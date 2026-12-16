import test from 'node:test';
import assert from 'node:assert/strict';
import { exercises, gradeExercise } from './exercises.mjs';

const examples = {
  true_false: ['2', '1'], multi: ['3|1', '1'], fill: [' Goes ', 'go'],
  match: ['3|1|2', '2|1|3'], order: ['3|4|2|1', '3|2|4|1'],
  group: ['1|2|1|2', '2|1|2|1'], label: ['2|1', '1|2'], tick: ['3 | 2', '3|2|1'],
  correction: ['PLAY', 'plays'], crossword: ['Bag | Cat', 'cat|bag'],
};

test('public exercises have no key and feedback follows server grading', () => {
  assert.deepEqual(exercises.map(q => q.id), Object.keys(examples));
  for (const q of exercises) {
    assert.deepEqual(Object.keys(q).sort(), ['id', 'options', 'prompt', 'type', 'unitId']);
    assert.equal(q.unitId, 1);
    const [right, wrong] = examples[q.id];
    assert.equal(gradeExercise(q.id, right).correct, true, q.id);
    const result = gradeExercise(q.id, wrong);
    assert.equal(result.correct, false, q.id);
    assert.ok(result.explanation.length > 0);
  }
});

test('reject unknown items, self-reported scores and malformed selections', () => {
  for (const answer of [null, 2, true, { correct: true }, ['2'], '', '0', '3', '2|1', '2'.repeat(101)]) {
    assert.equal(gradeExercise('true_false', answer), null);
  }
  for (const [id, answer] of [['missing', '1'], ['tick', '2|2'], ['multi', '1|'], ['fill', '1'],
    ['order', '3|3|2|1'], ['match', '2|1'], ['label', '1|4'], ['crossword', 'bag']]) {
    assert.equal(gradeExercise(id, answer), null);
  }
});
