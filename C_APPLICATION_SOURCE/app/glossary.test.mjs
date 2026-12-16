import test from 'node:test';
import assert from 'node:assert/strict';
import { glossary, searchGlossary } from './glossary.mjs';
import { units } from './learning.mjs';

test('glossary reuses unit vocabulary and supports bilingual accent-insensitive search',()=>{
  assert.ok(glossary.length>30);
  assert.ok(searchGlossary(' UNIFORM ').some(entry=>entry.word==='uniform'));
  assert.ok(searchGlossary('dong phuc').some(entry=>entry.word==='uniform'));
  assert.deepEqual(searchGlossary('đồng phục'),searchGlossary('dong phuc'));
  assert.deepEqual(searchGlossary('<script>'),[]);
  assert.equal(searchGlossary(null),null);
  assert.equal(searchGlossary('x'.repeat(101)),null);
  assert.equal(new Set(glossary.map(e=>e.word+'|'+e.meaning)).size,glossary.length);
  for (const e of glossary) {
    assert.ok(e.word && e.meaning && e.unitIds.length);
    assert.equal(new Set(e.unitIds).size,e.unitIds.length);
    assert.ok(e.unitIds.every(id=>units.some(u=>u.id===id && u.vocabulary.includes(e.word))));
  }
});
