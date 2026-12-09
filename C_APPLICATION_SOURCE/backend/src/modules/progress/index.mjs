// Public boundary for student progress in the local walking skeleton.
// Persisted demo records are replaceable by the planned Prisma repository.

import { randomUUID } from 'node:crypto';
import { mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const chapterSequences = Object.freeze({
  SEMESTER_1: Object.freeze(['1', '2', '3', 'R1', '4', '5', '6', 'R2']),
  SEMESTER_2: Object.freeze(['7', '8', '9', 'R3', '10', '11', '12', 'R4']),
});

const moduleDirectory = dirname(fileURLToPath(import.meta.url));
const progressFile = process.env.NODE_ENV === 'test'
  ? resolve(process.env.LINGUAFLOW_TEST_DIR, 'student-unit-progress.json')
  : resolve(moduleDirectory, '../../../data/student-unit-progress.json');
let storageError = false;

function createDefaultProgress() {
  return {
    SEMESTER_1: { completedChapterCodes: ['1'], activeChapterCode: '2' },
    SEMESTER_2: { completedChapterCodes: [], activeChapterCode: '7' },
  };
}

function isValidTermProgress(termCode, value) {
  if (!value || typeof value !== 'object' || !Array.isArray(value.completedChapterCodes)) return false;
  const sequence = chapterSequences[termCode];
  const completed = value.completedChapterCodes;
  return completed.length <= sequence.length
    && completed.every((code, index) => code === sequence[index])
    && value.activeChapterCode === (sequence[completed.length] ?? null);
}

function loadStore() {
  try {
    const parsed = JSON.parse(readFileSync(progressFile, 'utf8'));
    if (!parsed || parsed.version !== 1 || !parsed.students || typeof parsed.students !== 'object' || Array.isArray(parsed.students)) {
      throw new Error('Invalid progress file structure');
    }
    const entries = Object.entries(parsed.students);
    for (const [, terms] of entries) {
      if (!terms || typeof terms !== 'object' || Array.isArray(terms)
        || Object.keys(terms).length !== Object.keys(chapterSequences).length) throw new Error('Invalid student progress');
      for (const termCode of Object.keys(chapterSequences)) {
        if (!isValidTermProgress(termCode, terms[termCode])) throw new Error('Invalid term progress');
      }
    }
    return new Map(entries);
  } catch (error) {
    if (error.code === 'ENOENT') return new Map();
    // Do not overwrite a progress file we could not read or validate.
    storageError = true;
    return new Map();
  }
}

let store = loadStore();

function persistStore(nextStore) {
  try {
    mkdirSync(dirname(progressFile), { recursive: true });
    const temporaryFile = `${progressFile}.${process.pid}.${randomUUID()}.tmp`;
    const payload = JSON.stringify({ version: 1, students: Object.fromEntries(nextStore) }, null, 2);
    writeFileSync(temporaryFile, payload, { encoding: 'utf8', flag: 'wx' });
    renameSync(temporaryFile, progressFile);
    storageError = false;
    return true;
  } catch {
    storageError = true;
    return false;
  }
}

function readStudent(studentId) {
  return store.get(studentId) || createDefaultProgress();
}

function snapshot(studentId, termCode, terms = readStudent(studentId)) {
  const term = terms[termCode];
  return {
    studentId,
    termCode,
    completedChapterCodes: [...term.completedChapterCodes],
    activeChapterCode: term.activeChapterCode,
    source: 'demo_file',
  };
}

export function isDemoProgressStorageAvailable() {
  return !storageError;
}

export function isValidTermCode(termCode) {
  return Object.hasOwn(chapterSequences, termCode);
}

export function getDemoStudentProgress(studentId, termCode) {
  if (!isValidTermCode(termCode)) return null;
  return snapshot(studentId, termCode);
}

export function getDemoStudentProgressSummary(studentId) {
  const progress = readStudent(studentId);
  const totalChapterCount = Object.values(chapterSequences).reduce((total, sequence) => total + sequence.length, 0);
  const completedChapterCount = Object.values(progress).reduce((total, term) => total + term.completedChapterCodes.length, 0);
  return {
    studentId,
    completedChapterCount,
    totalChapterCount,
    completionPercent: Math.round((completedChapterCount / totalChapterCount) * 100),
    source: 'demo_file',
  };
}

export function completeDemoChapter(studentId, termCode, chapterCode) {
  if (!isValidTermCode(termCode) || !chapterSequences[termCode].includes(chapterCode)) {
    return { ok: false, reason: 'VALIDATION_FAILED' };
  }
  if (storageError) return { ok: false, reason: 'PERSISTENCE_UNAVAILABLE' };

  const currentTerms = readStudent(studentId);
  const currentProgress = currentTerms[termCode];
  if (currentProgress.completedChapterCodes.includes(chapterCode)) {
    return { ok: true, changed: false, progress: snapshot(studentId, termCode, currentTerms) };
  }
  if (currentProgress.activeChapterCode !== chapterCode) {
    return { ok: false, reason: 'CHAPTER_LOCKED', progress: snapshot(studentId, termCode, currentTerms) };
  }

  const nextTerms = structuredClone(currentTerms);
  nextTerms[termCode].completedChapterCodes.push(chapterCode);
  const index = chapterSequences[termCode].indexOf(chapterCode);
  nextTerms[termCode].activeChapterCode = chapterSequences[termCode][index + 1] || null;
  const nextStore = new Map(store);
  nextStore.set(studentId, nextTerms);
  if (!persistStore(nextStore)) return { ok: false, reason: 'PERSISTENCE_UNAVAILABLE' };
  store = nextStore;
  return { ok: true, changed: true, progress: snapshot(studentId, termCode, nextTerms) };
}

export function resetDemoStudentProgress(studentId) {
  if (storageError) return { ok: false, reason: 'PERSISTENCE_UNAVAILABLE' };
  const nextStore = new Map(store);
  nextStore.set(studentId, createDefaultProgress());
  if (!persistStore(nextStore)) return { ok: false, reason: 'PERSISTENCE_UNAVAILABLE' };
  store = nextStore;
  return { ok: true, studentId, source: 'demo_file', reset: true };
}
