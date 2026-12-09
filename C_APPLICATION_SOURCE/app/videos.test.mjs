import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { once } from 'node:events';
import { parseVideo, videoStore } from './videos.mjs';
import { createApp } from './server.mjs';

test('video API: teacher adds for own class, student sees it, CSP allows only video frames', async t => {
  const { server, passwords } = createApp();
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => server.close());
  const base = 'http://127.0.0.1:' + server.address().port;
  const cookies = {};
  const api = async (role, path, data, status = 200) => {
    const res = await fetch(base + '/api/' + path, { method: data ? 'POST' : 'GET',
      headers: { 'content-type': 'application/json', cookie: cookies[role] || '' }, body: data && JSON.stringify(data) });
    assert.equal(res.status, status, role + ' ' + path);
    if (path === 'login') cookies[role] = res.headers.get('set-cookie').split(';')[0];
    return res;
  };
  for (const role of ['student', 'teacher', 'parent']) await api(role, 'login', { username: role, password: passwords[role] });
  const video = { unitId: 1, skill: 'speaking', title: 'Mẫu hội thoại', url: 'https://youtu.be/dQw4w9WgXcQ' };
  await api('student', 'videos/add', video, 403);
  await api('parent', 'videos/add', video, 403);
  await api('teacher', 'videos/add', { ...video, url: 'https://evil.test/x' }, 400);
  await api('teacher', 'videos/add', video);
  const res = await api('student', 'state');
  const csp = res.headers.get('content-security-policy');
  assert.match(csp, /frame-src https:\/\/www\.youtube-nocookie\.com https:\/\/player\.vimeo\.com https:\/\/drive\.google\.com;/);
  assert.match(csp, /media-src 'self' blob:/);
  const { videos } = await res.json();
  assert.deepEqual(videos.map(v => [v.title, v.skill, v.system]), [['Mẫu hội thoại', 'speaking', false]]);
  assert.deepEqual((await (await api('parent', 'state')).json()).videos, []);
});

test('parseVideo accepts only https links of allowed providers', () => {
  for (const [url, expected] of [
    ['https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=10', 'youtube:dQw4w9WgXcQ'],
    ['https://youtu.be/dQw4w9WgXcQ', 'youtube:dQw4w9WgXcQ'],
    ['https://m.youtube.com/shorts/dQw4w9WgXcQ', 'youtube:dQw4w9WgXcQ'],
    ['https://vimeo.com/76979871', 'vimeo:76979871'],
    ['https://drive.google.com/file/d/1AbCdEfGhIjKlMnOp/view?usp=sharing', 'drive:1AbCdEfGhIjKlMnOp'],
  ]) {
    const v = parseVideo(url);
    assert.equal(v && v.provider + ':' + v.videoId, expected, url);
  }
  for (const url of [
    'http://www.youtube.com/watch?v=dQw4w9WgXcQ', 'https://evil.test/watch?v=dQw4w9WgXcQ',
    'https://youtube.com.evil.test/watch?v=dQw4w9WgXcQ', 'https://www.youtube.com/watch?v=bad"><script>',
    'javascript:alert(1)', 'https://user:pw@youtu.be/dQw4w9WgXcQ', 'https://drive.google.com/drive/folders/1AbCdEfGhIjKlMnOp',
    'not a url', 42, 'https://youtu.be/' + 'a'.repeat(600),
  ]) assert.equal(parseVideo(url), null, String(url));
});

test('video store scopes writes by role and class (TC-CR1-02..04)', () => {
  const db = new DatabaseSync(':memory:');
  try {
    db.exec(`CREATE TABLE users(id TEXT PRIMARY KEY);
      CREATE TABLE classes(id TEXT PRIMARY KEY);
      INSERT INTO users VALUES('admin'),('t6a'),('t6b'),('s6a'),('s6b'),('parent');
      INSERT INTO classes VALUES('6A'),('6B');`);
    const classes = { t6a: '6A', t6b: '6B', s6a: '6A', s6b: '6B' };
    const log = [];
    const store = videoStore(db, u => classes[u.id], (actor, action) => log.push(actor + ':' + action));
    const admin = { id: 'admin', role: 'admin' }, t6a = { id: 't6a', role: 'teacher' }, t6b = { id: 't6b', role: 'teacher' };
    const s6a = { id: 's6a', role: 'student' }, s6b = { id: 's6b', role: 'student' }, parent = { id: 'parent', role: 'parent' };
    const video = { unitId: 1, skill: 'listening', title: 'Listening 1', url: 'https://youtu.be/dQw4w9WgXcQ' };

    for (const actor of [s6a, parent, { id: 'x', role: 'teacher' }])
      assert.throws(() => store.add(actor, video), e => e.status === 403);
    for (const bad of [{ ...video, unitId: 17 }, { ...video, skill: 'grammar' }, { ...video, title: '' },
      { ...video, url: 'http://youtu.be/dQw4w9WgXcQ' }, { ...video, class: '6B' }])
      assert.throws(() => store.add(t6a, bad), e => e.status === 400);

    const system = store.add(admin, { ...video, title: 'System' }).id;
    const classA = store.add(t6a, { ...video, skill: 'speaking', title: 'Class 6A' }).id;
    const classB = store.add(t6b, { ...video, title: 'Class 6B' }).id;

    const titles = actor => store.list(actor).map(v => v.title);
    assert.deepEqual(titles(s6a), ['System', 'Class 6A']);
    assert.deepEqual(titles(s6b), ['System', 'Class 6B']);
    assert.deepEqual(titles(admin), ['System']);
    assert.deepEqual(store.list(parent), []);
    assert.equal(store.list(s6a)[0].embed, 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ');

    // A teacher cannot touch another class or system videos; admins cannot touch class videos.
    assert.throws(() => store.setVisible(t6a, { id: classB, visible: false }), e => e.status === 404);
    assert.throws(() => store.setVisible(t6a, { id: system, visible: false }), e => e.status === 404);
    assert.throws(() => store.setVisible(admin, { id: classA, visible: false }), e => e.status === 404);
    assert.throws(() => store.setVisible(s6a, { id: classA, visible: false }), e => e.status === 403);

    store.setVisible(t6a, { id: classA, visible: false });
    assert.deepEqual(titles(s6a), ['System']);
    assert.deepEqual(titles(t6a), ['System', 'Class 6A']);
    assert.equal(store.list(t6a)[1].visible, false);
    store.setVisible(t6a, { id: classA, visible: true });
    assert.deepEqual(titles(s6a), ['System', 'Class 6A']);

    assert.throws(() => db.exec(`UPDATE videos SET videoId='other' WHERE id=${system}`), /hidden or shown/);
    assert.equal(log.length, 5);
  } finally { db.close(); }
});
