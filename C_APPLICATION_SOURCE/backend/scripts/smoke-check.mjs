import { once } from 'node:events';
import { mkdtempSync, readFileSync, writeFileSync, unlinkSync, rmdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const assert = (condition, message) => {
  if (!condition) throw new Error(message);
};

const testDir = mkdtempSync(join(tmpdir(), 'linguaflow-smoke-'));
const testFile = join(testDir, 'student-unit-progress.json');
process.env.NODE_ENV = 'test';
process.env.LINGUAFLOW_TEST_DIR = testDir;
process.env.PORT = '0';
let server;
try {
  ({ server } = await import('../src/server.mjs'));
  if (!server.listening) await once(server, 'listening');
  await runChecks(`http://127.0.0.1:${server.address().port}`);
  await checkSavedProgress();
} finally {
  if (server) await new Promise((done) => server.close(done));
  try { unlinkSync(testFile); } catch (error) { if (error.code !== 'ENOENT') throw error; }
  rmdirSync(testDir);
}
console.log('SMOKE_OK health curriculum-terms progress-unlock parent-scope ai-answer-guard isolated-storage progress-validation');

async function runChecks(backend) {
  const ai = 'http://127.0.0.1:8000';

  const health = await fetch(`${backend}/api/v1/health`).then((r) => r.json());
  assert(health.status === 'ok', 'backend health is not ok');
  assert(health.ai === 'up', 'backend cannot reach AI service');
  const invalidUrl = await fetch(`${backend}/api/v1/students/%ZZ/progress`);
  assert(invalidUrl.status===400, 'malformed URL must not crash server');
  const hostileOrigin = await fetch(`${backend}/api/v1/students/student-001/progress/demo`,{
    method:'DELETE',headers:{origin:'https://unrelated.example','x-demo-student-id':'student-001'}
  });
  assert(hostileOrigin.status===403, 'other websites must not change local demo progress');
  assert(!hostileOrigin.headers.has('access-control-allow-origin'), 'blocked origin must not receive CORS access');
  const localOrigin = await fetch(`${backend}/api/v1/curriculum/terms`,{headers:{origin:backend}});
  assert(localOrigin.headers.get('access-control-allow-origin')===backend, 'local origin must work');

  const termsResponse = await fetch(`${backend}/api/v1/curriculum/terms`);
  assert(termsResponse.status === 200, 'curriculum term map should be available');
  const terms = await termsResponse.json();
  assert(terms.terms.length === 2, 'curriculum must expose two semesters');
  assert(terms.terms[0].volume.code === 'T1', 'semester 1 must map to textbook volume T1');
  assert(terms.terms[1].volume.code === 'T2', 'semester 2 must map to textbook volume T2');

  const demoHeaders = { 'x-demo-student-id': 'student-001' };
  const studentProgress = await fetch(`${backend}/api/v1/students/student-001/progress?termCode=SEMESTER_1`, { headers: demoHeaders });
  assert(studentProgress.status === 200, 'student progress should be readable with demo scope');
  const initialProgress = await studentProgress.json();
  assert(initialProgress.activeChapterCode === '2', 'demo progress should start with chapter 2 active');
  assert(initialProgress.source === 'demo_file', 'student progress should use the persistent demo store');
  const completeChapter = await fetch(`${backend}/api/v1/students/student-001/progress/chapters/2/complete?termCode=SEMESTER_1`, { method: 'POST', headers: demoHeaders });
  assert(completeChapter.status === 200, 'active chapter completion should succeed');
  const completedProgress = await completeChapter.json();
  assert(completedProgress.completedChapterCodes.includes('2'), 'completed chapter should be recorded');
  assert(completedProgress.activeChapterCode === '3', 'next chapter should unlock after completion');
  const parentAfterCompletion = await fetch(`${backend}/api/v1/parent/children/student-001/progress`, {
    headers: { 'x-demo-parent-link': 'ACTIVE' },
  }).then((r) => r.json());
  assert(parentAfterCompletion.aggregate.completedLessons === 2, 'parent aggregate should include the newly completed chapter');
  const blockedChapter = await fetch(`${backend}/api/v1/students/student-001/progress/chapters/4/complete?termCode=SEMESTER_1`, { method: 'POST', headers: demoHeaders });
  assert(blockedChapter.status === 409, 'locked chapter completion should be rejected');
  const hiddenProgress = await fetch(`${backend}/api/v1/students/student-001/progress?termCode=SEMESTER_1`);
  assert(hiddenProgress.status === 404, 'student progress without demo scope must be hidden');
  const reset = await fetch(`${backend}/api/v1/students/student-001/progress/demo`, { method: 'DELETE', headers: demoHeaders });
  assert(reset.ok, 'isolated demo reset should succeed');

  const parent = await fetch(`${backend}/api/v1/parent/children/student-001/progress`, {
    headers: { 'x-demo-parent-link': 'ACTIVE' },
  });
  assert(parent.status === 200, 'ACTIVE parent link should return progress');
  const progress = await parent.json();
  assert(progress.linkStatus === 'ACTIVE', 'progress response must expose ACTIVE link status');
  assert(progress.aggregate.totalLessons === 16, 'parent aggregate should use chapter progress summary');

  const blocked = await fetch(`${backend}/api/v1/parent/children/student-001/progress`);
  assert(blocked.status === 404, 'missing parent link must return non-disclosing 404');

  const tutor = await fetch(`${ai}/v1/tutor/HINT_1`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ student_prompt: 'Help', attempt_submitted: false, mode: 'HINT_1' }),
  }).then((r) => r.json());
  assert(tutor.answerRevealed === false, 'pre-submission tutor response must not reveal an answer');
}

async function checkSavedProgress() {
  const id = 'student-001';
  const saved = JSON.parse(readFileSync(testFile, 'utf8')).students[id];
  assert(saved.SEMESTER_1.activeChapterCode === '2', 'reset must persist');
  const term = (completedChapterCodes, activeChapterCode) => ({ completedChapterCodes, activeChapterCode });
  const cases = [
    ['missing', { SEMESTER_1: saved.SEMESTER_1 }],
    ['extra', { ...saved, OTHER: {} }],
    ['duplicate', { ...saved, SEMESTER_1: term(['1', '1'], '3') }],
    ['order', { ...saved, SEMESTER_1: term(['2', '1'], '3') }],
    ['skip-review', { ...saved, SEMESTER_1: term(['1', '2', '3'], '4') }],
    ['premature-end', { ...saved, SEMESTER_2: term(['7'], null) }],
  ];
  for (const [name, terms] of cases) {
    const raw = JSON.stringify({ version: 1, students: { [id]: terms } });
    writeFileSync(testFile, raw);
    const progress = await import(`../src/modules/progress/index.mjs?case=${name}`);
    assert(!progress.isDemoProgressStorageAvailable(), name);
    assert(!progress.resetDemoStudentProgress(id).ok, name);
    assert(!progress.completeDemoChapter(id, 'SEMESTER_1', '2').ok, name);
    assert(readFileSync(testFile, 'utf8') === raw, name);
  }
  saved.SEMESTER_2 = term(['7', '8', '9', 'R3', '10', '11', '12', 'R4'], null);
  writeFileSync(testFile, JSON.stringify({ version: 1, students: { [id]: saved } }));
  const valid = await import('../src/modules/progress/index.mjs?case=completed');
  assert(valid.isDemoProgressStorageAvailable(), 'completed semester should load');
  assert(valid.getDemoStudentProgressSummary(id).completedChapterCount === 9, 'valid parent total');
}
