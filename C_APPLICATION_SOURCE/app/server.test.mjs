import test from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { createApp } from './server.mjs';

test('role scope, scoring, progress, access revocation and privacy',async t=>{
  const {server,passwords} = createApp();
  server.listen(0,'127.0.0.1');
  await once(server,'listening');
  t.after(()=>server.close());
  const base = 'http://127.0.0.1:'+server.address().port;
  const cookies = {};
  async function api(role,path,data,status=200,headers={}) {
    const res = await fetch(base+'/api/'+path,{
      method:data?'POST':'GET', headers:{'content-type':'application/json',cookie:cookies[role]||'',...headers},
      body:data?JSON.stringify(data):undefined
    });
    assert.equal(res.status,status,role+' '+path+' '+res.status);
    if (path==='login' && res.ok) cookies[role]=res.headers.get('set-cookie').split(';')[0];
    return res.json();
  }
  await api('guest','state',null,401,{'x-demo-student-id':'student-001'});
  await api('guest','login',{},403,{origin:'https://invalid.test'});
  for (const [username,password] of Object.entries(passwords)) {
    await api(username,'login',{username,password});
    assert.equal((await api(username,'state')).user.role,username);
  }
  const submit = (unitId,answers,status)=>api('student','submit',{unitId,answers,correct:3,isCorrect:true,passed:true},status);
  const answers = {vocab:1,grammar:2,reading:0};
  assert.ok((await api('student','glossary?q=dong%20phuc')).entries.some(e=>e.word==='uniform'));
  await api('parent','glossary?q=uniform',null,403);
  await api('student','glossary?q='+('a'.repeat(101)),null,400);
  const initialPractice = (await api('student','state')).practiceHistory;
  assert.deepEqual(initialPractice,[]);
  const entry = {unitId:1,writing:'My journal',communication:'Hello!',project:'A poster',nowICan:false};
  await api('guest','journal',entry,401);
  for (const role of ['teacher','parent','admin']) await api(role,'journal',entry,403);
  await api('student','journal',{...entry,unitId:2},409);
  await api('student','journal',{...entry,unitId:999},400);
  for (const invalid of [{writing:1},{communication:null},{project:'x'.repeat(4001)},{nowICan:1}])
    await api('student','journal',{...entry,...invalid},400);
  assert.deepEqual((await api('student','state')).journal,[]);
  await api('student','journal',{...entry,student:'teacher',writing:'x'.repeat(4000)});
  await api('student','journal',entry);
  assert.deepEqual((await api('student','state')).journal,[entry]);
  assert.deepEqual((await api('teacher','state')).students[0].journal,[entry]);
  assert.equal('journal' in (await api('admin','state')),false);
  await api('student','practice',{id:'u2-p01',choice:1},409);
  assert.equal((await api('student','practice',{id:'u1-p01',choice:1})).correct,true);
  assert.equal((await api('student','state')).practiceHistory.length,1);
  assert.equal('practiceHistory' in (await api('parent','state')).students[0],false);
  assert.deepEqual((await api('student','state')).completed,[]);
  await api('student','link',{active:false},403);
  assert.equal((await api('student','exercise',{id:'fill',answer:'goes'})).correct,true);
  await api('parent','exercise',{id:'fill',answer:'goes'},403);
  await api('student','exercise',{id:'missing',answer:'goes'},400);
  await api('parent','submit',{unitId:1,answers},403);
  await api('teacher','user',{id:'admin',active:false},403);
  const resource = {stable_key:'unit1.original',unitId:1,title:'Original reading',text:'Our classroom is bright.',source:'Original test fixture'};
  await api('student','content/import',{items:[resource]},403);
  const draft = await api('admin','content/import',{items:[resource]});
  assert.equal((await api('student','state')).resources.length,0);
  await api('teacher','content/publish',{id:draft.ids[0]},403);
  await api('admin','content/publish',{id:draft.ids[0]});
  assert.equal((await api('student','state')).resources[0].text,resource.text);
  assert.deepEqual((await api('parent','state')).resources,[]);
  await api('teacher','assign',{unitId:1});
  assert.equal((await api('student','state')).assignments[0].unitId,1);
  await submit(2,answers,409);
  await submit(1,{},400);
  assert.equal((await submit(1,{...answers,vocab:0})).passed,false);
  await submit(2,answers,409);
  assert.equal((await submit(1,answers)).passed,true);
  assert.equal((await submit(1,answers)).passed,true);
  const student = await api('student','state');
  assert.deepEqual(student.completed,[1]);
  assert.equal(student.history.length,3);
  assert.equal((await api('teacher','state')).students[0].history.length,3);
  const child = (await api('parent','state')).students[0];
  assert.deepEqual(child.completed,[1]);
  assert.deepEqual(child.history,[]);
  assert.equal('journal' in child,false);
  assert.equal('journal' in (await api('parent','state')),false);
  await api('admin','link',{active:false});
  assert.deepEqual((await api('parent','state')).students,[]);
  await api('admin','link',{active:true});
  assert.equal((await api('parent','state')).students.length,1);
  assert.equal((await api('student','tutor',{unitId:1,message:'đáp án'})).hint.includes('thử tự làm'),true);
  await api('student','tutor',{unitId:3,message:'test'},409);
  await api('admin','user',{id:'student',active:false});
  await api('student','state',null,401);
  await api('admin','user',{id:'student',active:true});
  await api('student','state',null,401);
  await api('admin','logout',{});
  await api('admin','state',null,401);
});
