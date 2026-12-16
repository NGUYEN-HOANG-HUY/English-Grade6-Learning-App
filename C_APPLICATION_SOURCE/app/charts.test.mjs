import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

// charts.js is a classic browser script; run it in a sandbox and take the global it defines.
const ctx = {};
vm.runInNewContext(readFileSync(new URL('./public/charts.js', import.meta.url), 'utf8') + ';this.Charts=Charts', ctx);
const C = ctx.Charts;
const plain = v => JSON.parse(JSON.stringify(v)); // sandbox arrays have another prototype
const units = [{ id: 1, title: 'My New School', term: 1 }, { id: 4, title: 'Review 1', term: 1 }, { id: 9, title: 'Television', term: 2 }];

test('pct rounds and never divides by zero', () => {
  assert.equal(C.pct(5, 16), 31);
  assert.equal(C.pct(3, 0), 0);
});

test('byDay groups by UTC date over the last 7 days, oldest first', () => {
  const today = new Date('2026-12-10T08:00:00Z');
  const days = C.byDay([
    { at: '2026-12-10 07:00:00', correct: 1 }, { at: '2026-12-10 06:00:00', correct: 0 },
    { at: '2026-12-04 23:59:59', correct: 1 }, { at: '2026-12-03 10:00:00', correct: 1 },
  ], 7, today);
  assert.equal(days.length, 7);
  assert.deepEqual(plain(days.map(d => d.key)), ['2026-12-04','2026-12-05','2026-12-06','2026-12-07','2026-12-08','2026-12-09','2026-12-10']);
  assert.deepEqual([days[0].good, days[0].total], [1, 1]);
  assert.deepEqual([days[6].good, days[6].total], [1, 2]);
  assert.equal(days[6].label, 'T5');
});

test('chapterStates uses the newest attempt for unfinished chapters', () => {
  const s = C.chapterStates(units, [1], [{ unitId: 4, correct: 3, total: 5 }, { unitId: 4, correct: 1, total: 5 }, { unitId: 1, correct: 5, total: 5 }]);
  assert.deepEqual(plain(s.map(x => x.state)), ['done', 'tried', 'todo']);
  assert.deepEqual(plain(s[1].last), { correct: 3, total: 5 });
});

test('review chapters get short R codes', () => {
  assert.deepEqual(units.map(C.short), ['C1', 'R1', 'C9']);
});

test('rendered charts escape names', () => {
  const html = C.heatmap([{ name: '<b>x</b>', completed: [], history: [] }], units);
  assert.ok(html.includes('&lt;b&gt;x&lt;/b&gt;'));
  assert.ok(!html.includes('<b>x</b>'));
});
