import test from 'node:test';
import assert from 'node:assert/strict';
import { units, score, practice, gradePractice } from './learning.mjs';

test('two terms, four reviews, no private fields in public questions', () => {
  assert.equal(units.length, 16);
  assert.deepEqual(units.filter(u => u.title.startsWith('Review')).map(u => u.id), [4, 8, 12, 16]);
  for (const [index, u] of units.entries()) {
    assert.equal(u.id, index + 1);
    assert.equal(u.term, index < 8 ? 1 : 2);
    assert.deepEqual(u.questions.map(q => q.id), ['vocab', 'grammar', 'reading']);
    for (const q of u.questions) {
      assert.deepEqual(Object.keys(q).sort(), ['id', 'options', 'prompt']);
      assert.equal(new Set(q.options).size, 3);
      const results = q.options.map((_, i) => score(u.id, { vocab: i, grammar: i, reading: i }));
      assert.equal(results.filter(r => r.feedback.find(item => item.id === q.id).correct).length, 1);
    }
  }
});

test('server scores independently and rejects invalid submissions', () => {
  const answers = { vocab: 1, grammar: 2, reading: 0 };
  assert.equal(score(1, answers).correct, 3);
  assert.equal(score(1, { ...answers, vocab: 0 }).correct, 2);
  for (const invalid of [null, [], {}, { ...answers, isCorrect: true }, { ...answers, score: 3 },
    ...[-1, 3, 1.5, '1', null, true].map(vocab => ({ ...answers, vocab }))]) {
    assert.equal(score(1, invalid), null);
  }
  for (const invalid of ['1', 0, 1.1, 17, null]) assert.equal(score(invalid, answers), null);
});

test('Unit 1 and 2 each have 20 distinct exercises including optional practice', () => {
  assert.equal(new Set(practice.map(q => q.id)).size, 34);
  for (const u of units.slice(0, 2)) {
    const extra = practice.filter(q => q.unitId === u.id);
    assert.equal(new Set([...u.questions, ...extra].map(q => q.prompt)).size, 20);
    for (const q of extra) {
      assert.deepEqual(Object.keys(q).sort(), ['id', 'options', 'prompt', 'unitId']);
      assert.equal(new Set(q.options).size, 3);
      const results = q.options.map((_, i) => gradePractice(q.id, i));
      assert.equal(results.filter(result => result.correct).length, 1);
      assert.ok(results.every(result => result.explanation.length > 0));
    }
  }
  assert.equal(gradePractice('u1-p01', 1).correct, true);
  for (const invalid of [null, true, '1', -1, 0.5, 3, { isCorrect: true }]) {
    assert.equal(gradePractice('u1-p01', invalid), null);
  }
  assert.equal(gradePractice('unknown', 1), null);
});
