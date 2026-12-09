import { units, score, practice, gradePractice } from './learning.mjs';
import { exercises, gradeExercise } from './exercises.mjs';

export function check(ok, status = 403, message = 'Bạn không có quyền thực hiện thao tác này.') {
  if (!ok) throw Object.assign(new Error(message), { status });
}

export function school(db, auth) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS classes(id TEXT PRIMARY KEY, teacher TEXT REFERENCES users(id));
    CREATE TABLE IF NOT EXISTS pupils(id TEXT PRIMARY KEY REFERENCES users(id), class TEXT REFERENCES classes(id));
    CREATE TABLE IF NOT EXISTS links(parent TEXT, student TEXT, active INTEGER, verifiedBy TEXT, PRIMARY KEY(parent,student));
    CREATE TABLE IF NOT EXISTS attempts(id INTEGER PRIMARY KEY, student TEXT REFERENCES pupils(id), unitId INTEGER,
      correct INTEGER, total INTEGER, passed INTEGER, at TEXT DEFAULT CURRENT_TIMESTAMP);
    CREATE TABLE IF NOT EXISTS assignments(class TEXT, unitId INTEGER, PRIMARY KEY(class,unitId));
    CREATE TABLE IF NOT EXISTS practice_attempts(
      id INTEGER PRIMARY KEY, student TEXT NOT NULL REFERENCES pupils(id), unitId INTEGER NOT NULL,
      kind TEXT NOT NULL CHECK(kind IN ('practice','exercise')), itemId TEXT NOT NULL,
      correct INTEGER NOT NULL CHECK(correct IN (0,1)), at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
    CREATE TABLE IF NOT EXISTS journal(
      student TEXT NOT NULL REFERENCES pupils(id), unitId INTEGER NOT NULL,
      writing TEXT NOT NULL, communication TEXT NOT NULL, project TEXT NOT NULL,
      nowICan INTEGER NOT NULL CHECK(nowICan IN (0,1)), PRIMARY KEY(student,unitId));
    CREATE TABLE IF NOT EXISTS audit(id INTEGER PRIMARY KEY, actor TEXT, action TEXT, at TEXT DEFAULT CURRENT_TIMESTAMP);
    INSERT OR IGNORE INTO classes VALUES('6A','teacher');
    INSERT OR IGNORE INTO pupils VALUES('student','6A');
    INSERT OR IGNORE INTO links VALUES('parent','student',1,'admin');
  `);
  const rows = (sql,...args) => db.prepare(sql).all(...args);
  const run = (sql,...args) => db.prepare(sql).run(...args);
  const audit = (actor,action) => run('INSERT INTO audit(actor,action) VALUES(?,?)',actor,action);
  const completed = id => rows('SELECT DISTINCT unitId FROM attempts WHERE student=? AND passed=1 ORDER BY unitId',id).map(r=>r.unitId);
  const history = id => rows('SELECT unitId,correct,total,passed,at FROM attempts WHERE student=? ORDER BY id DESC LIMIT 50',id);
  const practiceHistory = id => rows('SELECT id,unitId,kind,itemId,correct,at FROM practice_attempts WHERE student=? ORDER BY id DESC LIMIT 50',id)
    .map(entry=>({...entry,correct:!!entry.correct}));
  const journal = id => rows('SELECT unitId,writing,communication,project,nowICan FROM journal WHERE student=? ORDER BY unitId',id)
    .map(entry=>({...entry,nowICan:!!entry.nowICan}));
  const classOf = user => user.role === 'teacher'
    ? rows('SELECT id FROM classes WHERE teacher=?',user.id)[0]?.id
    : rows('SELECT class FROM pupils WHERE id=?',user.id)[0]?.class;
  function state(user) {
    const result = { user, units, completed:[], history:[], assignments:[], students:[], users:[], audit:[], linked:false };
    if (['student','teacher'].includes(user.role)) {
      const group = classOf(user);
      check(group);
      result.assignments = rows('SELECT unitId FROM assignments WHERE class=?',group);
      if (user.role === 'student') {
        result.completed = completed(user.id);
        result.history = history(user.id);
        result.practiceHistory = practiceHistory(user.id);
        result.journal = journal(user.id);
        result.practice = practice.filter(q => q.unitId === 1 || result.completed.includes(1));
        result.exercises = exercises;
      } else {
        result.students = rows('SELECT u.id,u.name FROM users u JOIN pupils p ON u.id=p.id WHERE p.class=?',group)
          .map(s=>({...s,completed:completed(s.id),history:history(s.id),practiceHistory:practiceHistory(s.id),journal:journal(s.id)}));
      }
    }
    if (user.role === 'parent') {
      result.students = rows(`SELECT u.id,u.name FROM users u JOIN links l ON u.id=l.student
        JOIN users v ON v.id=l.verifiedBy AND v.role='admin'
        WHERE l.parent=? AND l.active=1 AND u.active=1`,user.id)
        .map(s=>({...s,completed:completed(s.id),history:[]}));
      result.linked = result.students.length > 0;
      result.units = units.map(({id,title,term})=>({id,title,term}));
    }
    if (user.role === 'admin') {
      result.users = rows('SELECT id,name,role,active FROM users').map(u=>({...u,active:!!u.active}));
      result.audit = rows('SELECT actor,action,at FROM audit ORDER BY id DESC LIMIT 50');
      result.linked = !!rows("SELECT active FROM links WHERE parent='parent' AND student='student'")[0]?.active;
    }
    return result;
  }

  function accessible(user, unitId) {
    check(user.role === 'student' && classOf(user));
    const unit = units.find(u=>u.id===unitId);
    check(unit,400,'Chương không hợp lệ.');
    const done = completed(user.id);
    check(units.every(u=>u.term!==unit.term || u.id>=unitId || done.includes(u.id)),409,'Hãy hoàn thành chương trước.');
    return unit;
  }

  function change(user, path, data) {
    const {unitId,active,id} = data;
    db.exec('BEGIN IMMEDIATE');
    try {
      let result = {ok:true};
      if (path === '/api/exercise') {
        const item = exercises.find(q=>q.id===id);
        check(item,400,'Câu hỏi không hợp lệ.');
        accessible(user,item.unitId);
        result = gradeExercise(id,data.answer);
        check(result,400,'Đáp án không hợp lệ.');
        run('INSERT INTO practice_attempts(student,unitId,kind,itemId,correct) VALUES(?,?,?,?,?)',user.id,item.unitId,'exercise',id,+result.correct);
      } else if (path === '/api/journal') {
        accessible(user,unitId);
        const {writing,communication,project,nowICan} = data;
        check([writing,communication,project].every(value=>typeof value==='string' && value.length<=4000)
          && typeof nowICan==='boolean',400,'Mỗi phần nhật ký cần là văn bản tối đa 4.000 ký tự và có trạng thái tự đánh giá.');
        run(`INSERT INTO journal(student,unitId,writing,communication,project,nowICan) VALUES(?,?,?,?,?,?)
          ON CONFLICT(student,unitId) DO UPDATE SET writing=excluded.writing, communication=excluded.communication,
          project=excluded.project, nowICan=excluded.nowICan`,user.id,unitId,writing,communication,project,+nowICan);
      } else if (path === '/api/practice') {
        const item = practice.find(q=>q.id===id);
        check(item,400,'Câu hỏi không hợp lệ.');
        accessible(user,item.unitId);
        result = gradePractice(id,data.choice);
        check(result,400,'Lựa chọn không hợp lệ.');
        run('INSERT INTO practice_attempts(student,unitId,kind,itemId,correct) VALUES(?,?,?,?,?)',user.id,item.unitId,'practice',id,+result.correct);
      } else if (path === '/api/submit') {
        accessible(user,unitId);
        const graded = score(unitId,data.answers);
        check(graded,400,'Hãy trả lời đầy đủ các câu hỏi.');
        const {correct,total} = graded;
        const passed = correct === total;
        run('INSERT INTO attempts(student,unitId,correct,total,passed) VALUES(?,?,?,?,?)',user.id,unitId,correct,total,+passed);
        result = {...graded,passed};
      } else if (path === '/api/assign') {
        check(user.role==='teacher' && classOf(user));
        check(units.some(u=>u.id===unitId),400,'Chương không hợp lệ.');
        run('INSERT OR IGNORE INTO assignments VALUES(?,?)',classOf(user),unitId);
        audit(user.id,'Giao bài ' + unitId + ' cho lớp ' + classOf(user));
      } else if (path === '/api/link' || path === '/api/user') {
        check(user.role==='admin');
        check(typeof active==='boolean',400,'Trạng thái không hợp lệ.');
        if (path === '/api/link') {
          run("UPDATE links SET active=?,verifiedBy=? WHERE parent='parent' AND student='student'",+active,user.id);
          audit(user.id,(active?'Xác minh':'Thu hồi')+' liên kết parent – student');
        } else {
          check(typeof id==='string' && id!==user.id && run('UPDATE users SET active=? WHERE id=?',+active,id).changes,400,'Tài khoản không hợp lệ.');
          if (!active) auth.disableSessions(id);
          audit(user.id,(active?'Mở khóa ':'Khóa ')+id);
        }
      } else check(false,404,'Không tìm thấy chức năng.');
      db.exec('COMMIT');
      return result;
    } catch (e) {
      db.exec('ROLLBACK');
      throw e;
    }
  }
  return {state,change,accessible,audit,classOf};
}
