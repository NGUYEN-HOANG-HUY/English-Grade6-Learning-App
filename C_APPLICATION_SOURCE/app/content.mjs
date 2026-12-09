const fail = (status, message) => { throw Object.assign(new Error(message), { status }); };
const admin = actor => { if (actor?.role !== 'admin') fail(403, 'Chỉ quản trị viên được quản lý học liệu.'); };
const fields = ['stable_key', 'unitId', 'title', 'text', 'source'];
const bounded = (value, limit) => typeof value === 'string' && value.trim().length > 0 && value.length <= limit;

export function contentStore(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS resources(
      id INTEGER PRIMARY KEY, stable_key TEXT NOT NULL, unitId INTEGER NOT NULL CHECK(unitId BETWEEN 1 AND 16),
      title TEXT NOT NULL, text TEXT NOT NULL, source TEXT NOT NULL,
      status TEXT NOT NULL CHECK(status IN ('DRAFT','PUBLISHED')),
      version INTEGER NOT NULL CHECK(version>0), UNIQUE(stable_key,version));
    CREATE TRIGGER IF NOT EXISTS resources_no_update BEFORE UPDATE ON resources
      WHEN OLD.status='PUBLISHED' BEGIN SELECT RAISE(ABORT,'Published content is immutable'); END;
    CREATE TRIGGER IF NOT EXISTS resources_no_delete BEFORE DELETE ON resources
      WHEN OLD.status='PUBLISHED' BEGIN SELECT RAISE(ABORT,'Published content is immutable'); END;
    CREATE TRIGGER IF NOT EXISTS resources_no_replace BEFORE INSERT ON resources
      WHEN EXISTS(SELECT 1 FROM resources WHERE status='PUBLISHED'
        AND (id=NEW.id OR (stable_key=NEW.stable_key AND version=NEW.version)))
      BEGIN SELECT RAISE(ABORT,'Published content is immutable'); END;
  `);
  const rows = (sql, ...args) => db.prepare(sql).all(...args);
  const transaction = work => {
    db.exec('BEGIN IMMEDIATE');
    try { const result = work(); db.exec('COMMIT'); return result; }
    catch (error) { db.exec('ROLLBACK'); throw error; }
  };
  return {
    published() {
      return rows(`SELECT r.* FROM resources r WHERE r.status='PUBLISHED'
        AND r.version=(SELECT MAX(v.version) FROM resources v WHERE v.stable_key=r.stable_key AND v.status='PUBLISHED')
        ORDER BY r.unitId,r.stable_key`);
    },
    drafts(actor) {
      admin(actor);
      return rows("SELECT * FROM resources WHERE status='DRAFT' ORDER BY id DESC");
    },
    importDraft(actor, body) {
      admin(actor);
      if (!body || typeof body !== 'object' || Array.isArray(body) ||
        Object.keys(body).length !== 1 || !Array.isArray(body.items) ||
        !body.items.length || body.items.length > 50) fail(400, 'Cần items gồm 1–50 dòng học liệu.');
      const errors = [];
      const keys = new Set();
      body.items.forEach((item, index) => {
        const valid = item && typeof item === 'object' && !Array.isArray(item) &&
          Object.keys(item).length === fields.length && fields.every(key => Object.hasOwn(item, key));
        if (!valid) { errors.push('Dòng ' + (index + 1) + ' cần đúng stable_key, unitId, title, text, source.'); return; }
        if (!bounded(item.stable_key,64) || !/^[a-zA-Z0-9][a-zA-Z0-9_.-]*$/.test(item.stable_key) ||
          keys.has(item.stable_key)) errors.push('Dòng ' + (index + 1) + ' có stable_key không hợp lệ hoặc trùng.');
        keys.add(item.stable_key);
        if (!Number.isInteger(item.unitId) || item.unitId < 1 || item.unitId > 16)
          errors.push('Dòng ' + (index + 1) + ' cần unitId từ 1 đến 16.');
        for (const [key, limit] of [['title',120],['text',4000],['source',500]])
          if (!bounded(item[key],limit)) errors.push('Dòng ' + (index + 1) + ' có ' + key + ' trống hoặc vượt ' + limit + ' ký tự.');
      });
      if (errors.length) fail(400, errors.join('\n'));
      return transaction(() => ({
        ids: body.items.map(item => {
          const version = db.prepare('SELECT COALESCE(MAX(version),0)+1 AS next FROM resources WHERE stable_key=?').get(item.stable_key).next;
          return Number(db.prepare("INSERT INTO resources(stable_key,unitId,title,text,source,status,version) VALUES(?,?,?,?,?,'DRAFT',?)")
            .run(item.stable_key,item.unitId,item.title.trim(),item.text.trim(),item.source.trim(),version).lastInsertRowid);
        }),
      }));
    },
    publish(actor, body) {
      admin(actor);
      if (!body || typeof body !== 'object' || Object.keys(body).length !== 1 ||
        !Number.isSafeInteger(body.id) || body.id <= 0) fail(400, 'Cần id bản nháp hợp lệ.');
      return transaction(() => {
        const record = db.prepare('SELECT * FROM resources WHERE id=?').get(body.id);
        if (!record) fail(404, 'Không tìm thấy học liệu.');
        if (record.status === 'PUBLISHED') return { ok:true, id:record.id };
        db.prepare("UPDATE resources SET status='PUBLISHED' WHERE id=?").run(record.id);
        return { ok:true, id:record.id };
      });
    },
  };
}
