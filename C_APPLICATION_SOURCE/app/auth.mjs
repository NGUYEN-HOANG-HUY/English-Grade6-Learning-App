import { createHash, randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';

const lifetime = 15 * 60 * 1000;
const demos = [
  ['student', 'Minh'], ['teacher', 'Cô Lan'],
  ['parent', 'Phụ huynh Minh'], ['admin', 'Quản trị viên'],
];
const digest = token => createHash('sha256').update(token).digest('hex');
const hash = (password, salt) => scryptSync(password, salt, 32);

function sessionKey(req) {
  const token = req.headers.cookie?.match(/(?:^|;\s*)lf_session=([\w-]{43})(?:;|$)/)?.[1];
  return token ? digest(token) : null;
}

// Local, loopback-only demo. The browser receives an opaque token, never a role.
export function createAuth(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY, role TEXT NOT NULL, name TEXT NOT NULL,
      active INTEGER NOT NULL DEFAULT 1 CHECK(active IN (0,1)),
      salt BLOB NOT NULL, verifier BLOB NOT NULL,
      failures INTEGER NOT NULL DEFAULT 0, locked_until INTEGER NOT NULL DEFAULT 0
    );
    CREATE TABLE IF NOT EXISTS sessions (
      user_id TEXT PRIMARY KEY REFERENCES users(id), token_hash TEXT UNIQUE NOT NULL,
      expires INTEGER NOT NULL
    );
    CREATE TRIGGER IF NOT EXISTS revoke_on_disable AFTER UPDATE OF active ON users
      WHEN NEW.active = 0 BEGIN DELETE FROM sessions WHERE user_id = NEW.id; END;
  `);
  const passwords = {};
  const lookup = db.prepare('SELECT * FROM users WHERE id=?');
  const seed = db.prepare('INSERT INTO users(id,role,name,salt,verifier) VALUES(?,?,?,?,?)');
  for (const [id, name] of demos) {
    if (lookup.get(id)) continue;
    const salt = randomBytes(16);
    passwords[id] = randomBytes(12).toString('base64url');
    seed.run(id, id, name, salt, hash(passwords[id], salt));
  }

  // Bound total expensive password checks, including requests for unknown names.
  let windowEnd = 0;
  let checks = 0;
  function login(username, password) {
    if (typeof username !== 'string' || !/^[a-z]{1,32}$/.test(username)
      || typeof password !== 'string' || !password.length || password.length > 128) return null;
    const now = Date.now();
    if (now >= windowEnd) {
      windowEnd = now + 60_000;
      checks = 0;
    }
    if (++checks > 60) return null;
    const user = lookup.get(username);
    if (user && user.locked_until > now) return null;
    const candidate = hash(password, user?.salt ?? Buffer.alloc(16));
    if (!user?.active) return null;
    if (!timingSafeEqual(candidate, user.verifier)) {
      const failures = user.failures + 1;
      db.prepare('UPDATE users SET failures=?,locked_until=? WHERE id=?')
        .run(failures >= 5 ? 0 : failures, failures >= 5 ? now + lifetime : 0, username);
      return null;
    }
    const token = randomBytes(32).toString('base64url');
    db.prepare('UPDATE users SET failures=0,locked_until=0 WHERE id=?').run(username);
    db.prepare('INSERT OR REPLACE INTO sessions(user_id,token_hash,expires) VALUES(?,?,?)')
      .run(username, digest(token), now + lifetime);
    return `lf_session=${token}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${lifetime / 1000}`;
  }

  const find = db.prepare(`SELECT u.id,u.role,u.name FROM users u JOIN sessions s ON s.user_id=u.id
    WHERE s.token_hash=? AND s.expires>? AND u.active=1`);
  function current(req) {
    return find.get(sessionKey(req), Date.now()) ?? null;
  }
  function logout(req) {
    db.prepare('DELETE FROM sessions WHERE token_hash=?').run(sessionKey(req));
  }
  function disableSessions(id) {
    db.prepare('DELETE FROM sessions WHERE user_id=?').run(id);
  }
  function updateAccount(req,data) {
    const actor = current(req);
    const fail = (status,message)=>{throw Object.assign(new Error(message),{status});};
    if (!actor) fail(401,'Vui lòng đăng nhập lại.');
    if (!data || typeof data!=='object' || Array.isArray(data)
      || Object.keys(data).some(key=>!['name','currentPassword','newPassword'].includes(key))
      || typeof data.name!=='string' || !data.name.trim() || data.name.trim().length>80
      || /[\u0000-\u001f\u007f]/.test(data.name)) fail(400,'Tên hiển thị cần từ 1 đến 80 ký tự.');
    const changing = data.newPassword !== undefined && data.newPassword !== '';
    if (changing) {
      if (typeof data.newPassword!=='string' || data.newPassword.length<12 || data.newPassword.length>128
        || data.newPassword===data.currentPassword) fail(400,'Mật khẩu mới cần 12–128 ký tự và khác mật khẩu hiện tại.');
      if (!login(actor.id,data.currentPassword)) fail(400,'Mật khẩu hiện tại chưa đúng hoặc tài khoản đang bị khóa tạm.');
    }
    db.exec('BEGIN IMMEDIATE');
    try {
      db.prepare('UPDATE users SET name=? WHERE id=?').run(data.name.trim(),actor.id);
      if (changing) {
        const salt = randomBytes(16);
        db.prepare('UPDATE users SET salt=?,verifier=? WHERE id=?').run(salt,hash(data.newPassword,salt),actor.id);
        disableSessions(actor.id);
      }
      db.exec('COMMIT');
    } catch(error) {
      db.exec('ROLLBACK');
      throw error;
    }
    return {ok:true,reauthenticate:changing};
  }
  return { login, current, logout, disableSessions, passwords, updateAccount };
}
