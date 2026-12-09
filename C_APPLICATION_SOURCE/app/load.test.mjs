import test from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { DatabaseSync } from 'node:sqlite';
import { mkdtempSync, rmdirSync, unlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createApp } from './server.mjs';

test('local /api/state burst with 20 distinct authenticated student sessions', async t => {
  const dir = mkdtempSync(join(tmpdir(), 'linguaflow-load-'));
  const filename = join(dir, 'load.sqlite');
  const {server, passwords} = createApp(filename);
  t.after(async () => {
    await new Promise(resolve => server.close(resolve));
    unlinkSync(filename);
    rmdirSync(dir);
  });
  const ids = Array.from({length:20}, (_,i) => 'pupil' + String.fromCharCode(97+i));
  const db = new DatabaseSync(filename);
  try {
    // Only the temporary fixture shares a password. Each login issues its own cookie.
    const add = db.prepare(`INSERT INTO users(id,role,name,salt,verifier)
      SELECT ?,role,?,salt,verifier FROM users WHERE id='student'`);
    const enroll = db.prepare("INSERT INTO pupils(id,class) VALUES(?,'6A')");
    for (const id of ids) {
      add.run(id,id);
      enroll.run(id);
    }
  } finally {
    db.close();
  }
  server.listen(0,'127.0.0.1');
  await once(server,'listening');
  const base = 'http://127.0.0.1:' + server.address().port;
  const sessions = new Map();
  for (const username of ids) {
    const response = await fetch(base + '/api/login', {
      method:'POST',headers:{'content-type':'application/json'},
      body:JSON.stringify({username,password:passwords.student})
    });
    assert.equal(response.status,200);
    await response.json();
    sessions.set(username,response.headers.get('set-cookie').split(';')[0]);
  }
  assert.equal(new Set(sessions.values()).size,20);
  // Measure one concurrent burst through full JSON decoding, excluding login and setup.
  const timings = await Promise.all(ids.map(async id => {
    const start = performance.now();
    const response = await fetch(base + '/api/state', {
      headers:{cookie:sessions.get(id)},signal:AbortSignal.timeout(10000)
    });
    assert.equal(response.status,200);
    const state = await response.json();
    const elapsed = performance.now() - start;
    assert.equal(state.user.id,id);
    assert.equal(state.user.role,'student');
    assert.ok(state.units.length > 0);
    return elapsed;
  }));
  timings.sort((a,b) => a-b);
  const p95 = timings[Math.ceil(timings.length * 0.95)-1];
  t.diagnostic(`Local GET /api/state: n=${timings.length}, p95=${p95.toFixed(1)} ms, max=${timings.at(-1).toFixed(1)} ms`);
  assert.ok(p95 <= 3000, 'local state p95 exceeded 3000 ms');
  // Exercise writes under overlapping requests and verify ownership on subsequent reads.
  await Promise.all(ids.map(async id => {
    const response = await fetch(base + '/api/journal', {
      method:'POST', headers:{cookie:sessions.get(id),'content-type':'application/json'},
      body:JSON.stringify({unitId:1,writing:'Writing by '+id,communication:'Hello '+id,
        project:'Project by '+id,nowICan:true}),signal:AbortSignal.timeout(10000)
    });
    assert.equal(response.status,200);
    await response.json();
  }));
  await Promise.all(ids.map(async id => {
    const response = await fetch(base + '/api/state', {
      headers:{cookie:sessions.get(id)},signal:AbortSignal.timeout(10000)
    });
    assert.equal(response.status,200);
    const state = await response.json();
    assert.deepEqual(state.journal,[{unitId:1,writing:'Writing by '+id,
      communication:'Hello '+id,project:'Project by '+id,nowICan:true}]);
  }));
  t.diagnostic('20 concurrent journal saves retained, each visible only in its student state.');
});
