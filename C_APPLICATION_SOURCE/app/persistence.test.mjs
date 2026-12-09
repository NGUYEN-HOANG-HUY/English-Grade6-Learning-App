import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { mkdtempSync, rmdirSync, unlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createAuth } from './auth.mjs';
import { school } from './school.mjs';

test('reopen a school database without losing work or widening class access', () => {
  const dir = mkdtempSync(join(tmpdir(), 'linguaflow-school-'));
  const filename = join(dir, 'test.sqlite');
  const student = {id:'student',role:'student'};
  const teacher = {id:'teacher',role:'teacher'};
  const admin = {id:'admin',role:'admin'};
  const parent = {id:'parent',role:'parent'};
  const entry = {unitId:2,writing:'Nhà của em',communication:'Hello',project:'My room',nowICan:true};
  let db = new DatabaseSync(filename);
  try {
    const first = school(db,createAuth(db));
    first.change(student,'/api/submit',{unitId:1,answers:{vocab:1,grammar:2,reading:0}});
    first.change(student,'/api/journal',entry);
    first.change(teacher,'/api/assign',{unitId:2});
    first.change(admin,'/api/link',{active:false});
    first.change(student,'/api/practice',{id:'u1-p01',choice:1,correct:false});
    first.change(student,'/api/exercise',{id:'fill',answer:'wrong',correct:true});
    assert.throws(()=>first.change(student,'/api/exercise',{id:'fill',answer:null}));
    db.close();
    db = new DatabaseSync(filename);
    const auth = createAuth(db);
    assert.deepEqual(auth.passwords,{});
    const second = school(db,auth);
    const state = second.state(student);
    assert.deepEqual(state.journal,[entry]);
    assert.deepEqual(state.completed,[1]);
    assert.equal(state.history.length,1);
    assert.equal(state.practiceHistory.length,2);
    assert.equal(state.practiceHistory[0].correct,false);
    assert.equal(state.practiceHistory[1].correct,true);
    assert.deepEqual(second.state(teacher).students[0].practiceHistory,state.practiceHistory);
    assert.equal('practiceHistory' in second.state(parent),false);
    assert.equal('practiceHistory' in second.state(admin),false);
    assert.equal(state.assignments[0].unitId,2);
    assert.deepEqual(second.state(parent).students,[]);
    assert.deepEqual(second.state(teacher).students[0].journal,[entry]);
    db.exec("INSERT INTO classes VALUES('6B',NULL); UPDATE pupils SET class='6B' WHERE id='student'");
    assert.deepEqual(second.state(teacher).students,[]);
    assert.deepEqual(second.state(student).journal,[entry]);
    assert.deepEqual(second.state(student).practiceHistory,state.practiceHistory);
  } finally {
    if (db.isOpen) db.close();
    unlinkSync(filename);
    rmdirSync(dir);
  }
});
