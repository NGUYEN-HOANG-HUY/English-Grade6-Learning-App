// CR-001: video links per unit and skill. System videos (admin) reach every class;
// class videos (teacher) reach only that teacher's class. Rows are never edited, only hidden.
const fail = (status, message) => { throw Object.assign(new Error(message), { status }); };
export const SKILLS = ['listening', 'speaking', 'reading', 'writing'];

// Only the provider and id are stored; the embed URL is rebuilt from a fixed template,
// so no user-supplied URL ever reaches an iframe.
const embeds = {
  youtube: id => 'https://www.youtube-nocookie.com/embed/' + id,
  vimeo: id => 'https://player.vimeo.com/video/' + id,
  drive: id => 'https://drive.google.com/file/d/' + id + '/preview',
};

export function parseVideo(value) {
  if (typeof value !== 'string' || value.length > 500) return null;
  let url;
  try { url = new URL(value.trim()); } catch { return null; }
  if (url.protocol !== 'https:' || url.username || url.password || url.port) return null;
  const host = url.hostname.toLowerCase().replace(/^(www|m)\./, '');
  const parts = url.pathname.split('/').filter(Boolean);
  let provider, id;
  if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    provider = 'youtube';
    id = parts[0] === 'watch' || !parts.length ? url.searchParams.get('v')
      : ['embed', 'shorts', 'live'].includes(parts[0]) ? parts[1] : null;
  } else if (host === 'youtu.be') { provider = 'youtube'; id = parts[0]; }
  else if (host === 'vimeo.com' || host === 'player.vimeo.com') {
    provider = 'vimeo'; id = parts.find(p => /^\d+$/.test(p));
  } else if (host === 'drive.google.com' && parts[0] === 'file' && parts[1] === 'd') {
    provider = 'drive'; id = parts[2];
  } else return null;
  const valid = { youtube: /^[\w-]{11}$/, vimeo: /^\d{1,12}$/, drive: /^[\w-]{10,100}$/ }[provider];
  return id && valid.test(id) ? { provider, videoId: id } : null;
}

export function videoStore(db, classOf, audit) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS videos(
      id INTEGER PRIMARY KEY, class TEXT REFERENCES classes(id),
      unitId INTEGER NOT NULL CHECK(unitId BETWEEN 1 AND 16),
      skill TEXT NOT NULL CHECK(skill IN ('listening','speaking','reading','writing')),
      title TEXT NOT NULL, provider TEXT NOT NULL CHECK(provider IN ('youtube','vimeo','drive')),
      videoId TEXT NOT NULL, createdBy TEXT NOT NULL REFERENCES users(id),
      visible INTEGER NOT NULL DEFAULT 1 CHECK(visible IN (0,1)), at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
    CREATE TRIGGER IF NOT EXISTS videos_hide_only BEFORE UPDATE ON videos
      WHEN NEW.id<>OLD.id OR NEW.class IS NOT OLD.class OR NEW.unitId<>OLD.unitId OR NEW.skill<>OLD.skill
        OR NEW.title<>OLD.title OR NEW.provider<>OLD.provider OR NEW.videoId<>OLD.videoId OR NEW.createdBy<>OLD.createdBy
      BEGIN SELECT RAISE(ABORT,'Videos can only be hidden or shown'); END;
  `);
  // Teachers manage their class, admins manage system videos (class IS NULL); nobody else writes.
  const scope = actor => {
    if (actor?.role === 'admin') return null;
    const group = actor?.role === 'teacher' && classOf(actor);
    if (!group) fail(403, 'Chỉ giáo viên của lớp hoặc quản trị viên được quản lý video.');
    return group;
  };
  const view = row => ({ ...row, visible: !!row.visible, system: row.class === null, embed: embeds[row.provider](row.videoId) });
  return {
    list(actor) {
      if (actor.role === 'admin')
        return db.prepare('SELECT * FROM videos WHERE class IS NULL ORDER BY unitId,id').all().map(view);
      const group = ['student', 'teacher'].includes(actor.role) && classOf(actor);
      if (!group) return [];
      // Students see only visible videos; teachers also see their hidden class videos to restore them.
      return db.prepare(`SELECT * FROM videos WHERE (class IS NULL AND visible=1)
        OR (class=? AND (visible=1 OR ?)) ORDER BY unitId,id`).all(group, +(actor.role === 'teacher')).map(view);
    },
    add(actor, data) {
      const group = scope(actor);
      if (!data || Object.keys(data).sort().join() !== 'skill,title,unitId,url') fail(400, 'Cần đúng unitId, skill, title, url.');
      const { unitId, skill, title, url } = data;
      if (!Number.isInteger(unitId) || unitId < 1 || unitId > 16) fail(400, 'Chương không hợp lệ.');
      if (!SKILLS.includes(skill)) fail(400, 'Kỹ năng không hợp lệ.');
      if (typeof title !== 'string' || !title.trim() || title.length > 120) fail(400, 'Tiêu đề cần 1–120 ký tự.');
      const video = parseVideo(url);
      if (!video) fail(400, 'Chỉ nhận đường dẫn https của YouTube, Vimeo hoặc Google Drive.');
      const id = Number(db.prepare('INSERT INTO videos(class,unitId,skill,title,provider,videoId,createdBy) VALUES(?,?,?,?,?,?,?)')
        .run(group, unitId, skill, title.trim(), video.provider, video.videoId, actor.id).lastInsertRowid);
      audit(actor.id, 'Thêm video ' + id + (group ? ' cho lớp ' + group : ' hệ thống'));
      return { ok: true, id };
    },
    setVisible(actor, data) {
      const group = scope(actor);
      if (!data || Object.keys(data).sort().join() !== 'id,visible' || !Number.isSafeInteger(data.id)
        || typeof data.visible !== 'boolean') fail(400, 'Cần id và trạng thái hiển thị.');
      const changed = db.prepare('UPDATE videos SET visible=? WHERE id=? AND class IS ?').run(+data.visible, data.id, group).changes;
      if (!changed) fail(404, 'Không tìm thấy video trong phạm vi của bạn.');
      audit(actor.id, (data.visible ? 'Hiện' : 'Ẩn') + ' video ' + data.id);
      return { ok: true };
    },
  };
}
