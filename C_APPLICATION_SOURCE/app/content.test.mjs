import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { contentStore } from './content.mjs';

test('content import validates all rows and authorizes each mutation', () => {
  const db = new DatabaseSync(':memory:');
  try {
    const store = contentStore(db);
    const actor = {id:'admin',role:'admin'};
    const item = {stable_key:'school.reading',unitId:1,title:'My school',text:'Our class meets in the library.',source:'Original local exercise'};
    for (const role of ['student','teacher','parent',undefined]) {
      assert.throws(()=>store.importDraft({role},{items:[item]}),e=>e.status===403);
      assert.throws(()=>store.publish({role},{id:1}),e=>e.status===403);
      assert.throws(()=>store.drafts({role}),e=>e.status===403);
    }
    for (const invalid of [{...item,unitId:17},{...item,extra:true},{...item,source:''},{...item,text:'x'.repeat(4001)}]) {
      assert.throws(()=>store.importDraft(actor,{items:[item,invalid]}),e=>e.status===400 && /Dòng 2/.test(e.message));
      assert.equal(store.drafts(actor).length,0);
    }
    const first = store.importDraft(actor,{items:[item]}).ids[0];
    assert.equal(store.published().length,0);
    store.publish(actor,{id:first});
    assert.equal(store.published()[0].version,1);
    const second = store.importDraft(actor,{items:[{...item,text:'A revised original reading.'}]}).ids[0];
    assert.equal(store.published()[0].version,1);
    store.publish(actor,{id:second});
    assert.equal(store.published().length,1);
    assert.equal(store.published()[0].version,2);
    assert.equal(db.prepare('SELECT text FROM resources WHERE id=?').get(first).text,item.text);
    for (const sql of [
      'DELETE FROM resources WHERE id=1',
      "UPDATE resources SET text='changed' WHERE id=1",
      "INSERT OR REPLACE INTO resources VALUES(1,'other',1,'x','x','x','DRAFT',3)",
      "INSERT OR REPLACE INTO resources VALUES(20,'school.reading',1,'x','x','x','DRAFT',1)",
    ]) assert.throws(()=>db.exec(sql),/immutable/);
    assert.equal(store.publish(actor,{id:first}).ok,true);
    assert.equal(store.published()[0].version,2);
  } finally { db.close(); }
});
