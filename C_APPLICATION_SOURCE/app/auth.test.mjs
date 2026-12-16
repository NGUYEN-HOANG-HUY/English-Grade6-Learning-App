import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { createAuth } from './auth.mjs';

const request = cookie => ({ headers: { cookie: cookie.split(';')[0] } });

test('demo accounts, expiry, lockout and revocation', t => {
  const db = new DatabaseSync(':memory:');
  t.after(() => db.close());
  const auth = createAuth(db);
  assert.deepEqual(createAuth(db).passwords, {});
  assert.equal(auth.current({ headers: { 'x-demo-student-id': 'student' } }), null);
  assert.equal(auth.login('admin', {}), null);
  assert.equal(auth.login('unknown', 'wrong'), null);
  for (const id of ['student', 'teacher', 'parent', 'admin']) {
    const cookie = auth.login(id, auth.passwords[id]);
    assert.ok(cookie.includes('HttpOnly') && cookie.includes('SameSite=Strict'));
    const req = request(cookie);
    const user = auth.current(req);
    assert.equal(user.role, id);
    assert.deepEqual(Object.keys(user).sort(), ['id', 'name', 'role']);
    req.headers.cookie += '; role=admin';
    assert.equal(auth.current(req).role, id);
    auth.logout(req);
    assert.equal(auth.current(req), null);
  }
  const login = () => auth.login('student', auth.passwords.student);
  const previous = request(login());
  const renewed = request(login());
  assert.equal(auth.current(previous), null);
  db.exec("UPDATE sessions SET expires=0 WHERE user_id='student'");
  assert.equal(auth.current(renewed), null);
  const disabled = request(login());
  db.exec("UPDATE users SET active=0 WHERE id='student'");
  assert.equal(login(), null);
  db.exec("UPDATE users SET active=1 WHERE id='student'");
  assert.equal(auth.current(disabled), null);
  for (let i = 0; i < 5; i++) assert.equal(auth.login('student', 'wrong'), null);
  assert.equal(login(), null);
  db.exec("UPDATE users SET locked_until=0 WHERE id='student'");
  const final = request(login());
  assert.equal(auth.current(final).id, 'student');
  auth.disableSessions('student');
  assert.equal(auth.current(final), null);
});

test('own account update validates password and revokes every old session',t=>{
  const db = new DatabaseSync(':memory:');
  t.after(()=>db.close());
  const auth = createAuth(db);
  const req = request(auth.login('student',auth.passwords.student));
  assert.throws(()=>auth.updateAccount(req,{name:'New',role:'admin'}),{status:400});
  assert.throws(()=>auth.updateAccount(req,{name:'x'.repeat(81)}),{status:400});
  assert.deepEqual(auth.updateAccount(req,{name:'Minh mới'}),{ok:true,reauthenticate:false});
  assert.equal(auth.current(req).name,'Minh mới');
  const next = 'A-new-demo-password-42';
  assert.throws(()=>auth.updateAccount(req,{name:'Other',currentPassword:'wrong',newPassword:next}),{status:400});
  assert.equal(auth.current(req).name,'Minh mới');
  assert.throws(()=>auth.updateAccount(req,{name:'Other',currentPassword:auth.passwords.student,newPassword:'short'}),{status:400});
  assert.deepEqual(auth.updateAccount(req,{name:'Minh mới',currentPassword:auth.passwords.student,newPassword:next}),{ok:true,reauthenticate:true});
  assert.equal(auth.current(req),null);
  assert.equal(auth.login('student',auth.passwords.student),null);
  assert.equal(auth.current(request(auth.login('student',next))).role,'student');
  assert.equal(auth.current(request(auth.login('teacher',auth.passwords.teacher))).name,'Cô Lan');
});
