import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { getDemoCurriculumTerms } from './modules/curriculum/index.mjs';
import {
  completeDemoChapter,
  getDemoStudentProgress,
  getDemoStudentProgressSummary,
  isDemoProgressStorageAvailable,
  isValidTermCode,
  resetDemoStudentProgress,
} from './modules/progress/index.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const prototypeFile = resolve(here, '../../../A_PROJECT_MANAGEMENT_DOCUMENTATION/07_Tai_lieu_ky_thuat/design/prototype/index.html');
const port = Number(process.env.PORT || 4000);
const aiHealthUrl = process.env.AI_SERVICE_URL || 'http://127.0.0.1:8000/v1/health';

const sendJson = (res, status, body) => {
  const payload = JSON.stringify(body);
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
  });
  res.end(payload);
};

const sendPrototype = async (res) => {
  try {
    const html = await readFile(prototypeFile, 'utf8');
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' });
    res.end(html);
  } catch {
    sendJson(res, 500, { error: 'PROTOTYPE_NOT_FOUND' });
  }
};

export const server = createServer(async (req, res) => {
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('X-Frame-Options','DENY');
  res.setHeader('Vary','Origin');
  const allowedHosts = new Set([`127.0.0.1:${server.address().port}`,`localhost:${server.address().port}`]);
  if (!allowedHosts.has(req.headers.host)) return sendJson(res,403,{code:'HOST_NOT_ALLOWED'});
  const origin = req.headers.origin;
  if (origin && ![...allowedHosts].some(host=>origin===`http://${host}`)) {
    return sendJson(res,403,{code:'ORIGIN_NOT_ALLOWED'});
  }
  if (origin) res.setHeader('Access-Control-Allow-Origin',origin);
  let url;
  try {
    url = new URL(req.url || '/', `http://${req.headers.host}`);
    decodeURIComponent(url.pathname);
  } catch {
    return sendJson(res,400,{code:'INVALID_URL'});
  }
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'access-control-allow-methods': 'GET,POST,DELETE,OPTIONS',
      'access-control-allow-headers': 'content-type,x-demo-parent-link,x-demo-student-id',
    });
    return res.end();
  }

  if (req.method === 'GET' && url.pathname === '/') return sendPrototype(res);

  if (req.method === 'GET' && url.pathname === '/favicon.ico') {
    res.writeHead(204, { 'cache-control': 'public, max-age=86400' });
    return res.end();
  }

  if (req.method === 'GET' && url.pathname === '/api/v1/health') {
    let ai = 'down';
    try {
      const response = await fetch(aiHealthUrl, { signal: AbortSignal.timeout(1200) });
      if (response.ok) ai = 'up';
    } catch {
      ai = 'down';
    }
    const available = isDemoProgressStorageAvailable();
    return sendJson(res, available ? 200 : 503, { status: available ? 'ok' : 'degraded', db: 'mock', progressStore: available ? 'file' : 'unavailable', ai, version: '0.4.0-skeleton' });
  }

  if (req.method === 'GET' && url.pathname === '/api/v1/curriculum/terms') {
    return sendJson(res, 200, getDemoCurriculumTerms());
  }

  const progressMatch = url.pathname.match(/^\/api\/v1\/students\/([^/]+)\/progress$/);
  const chapterCompleteMatch = url.pathname.match(/^\/api\/v1\/students\/([^/]+)\/progress\/chapters\/([^/]+)\/complete$/);
  const progressResetMatch = url.pathname.match(/^\/api\/v1\/students\/([^/]+)\/progress\/demo$/);
  if (progressMatch || chapterCompleteMatch || progressResetMatch) {
    const studentId = decodeURIComponent((progressMatch || chapterCompleteMatch || progressResetMatch)[1]);
    if (studentId !== 'student-001' || req.headers['x-demo-student-id'] !== studentId) {
      return sendJson(res, 404, { error: { code: 'RESOURCE_NOT_FOUND', message: 'Student progress is not available.' } });
    }
    if (!isDemoProgressStorageAvailable()) {
      return sendJson(res, 503, { error: { code: 'PROGRESS_STORAGE_UNAVAILABLE', message: 'Demo progress storage is unavailable.' } });
    }
    if (progressResetMatch && req.method === 'DELETE') {
      const result = resetDemoStudentProgress(studentId);
      if (!result.ok) return sendJson(res, 503, { error: { code: 'PROGRESS_STORAGE_UNAVAILABLE', message: 'Demo progress storage is unavailable.' } });
      return sendJson(res, 200, result);
    }
    const termCode = url.searchParams.get('termCode') || 'SEMESTER_1';
    if (!isValidTermCode(termCode)) {
      return sendJson(res, 400, { error: { code: 'VALIDATION_FAILED', message: 'termCode is invalid.' } });
    }
    if (progressMatch && req.method === 'GET') {
      return sendJson(res, 200, getDemoStudentProgress(studentId, termCode));
    }
    if (chapterCompleteMatch && req.method === 'POST') {
      const chapterCode = decodeURIComponent(chapterCompleteMatch[2]);
      const result = completeDemoChapter(studentId, termCode, chapterCode);
      if (!result.ok && result.reason === 'CHAPTER_LOCKED') {
        return sendJson(res, 409, { error: { code: 'CHAPTER_LOCKED', message: 'Complete the active chapter first.' }, progress: result.progress });
      }
      if (!result.ok && result.reason === 'PERSISTENCE_UNAVAILABLE') {
        return sendJson(res, 503, { error: { code: 'PROGRESS_STORAGE_UNAVAILABLE', message: 'Demo progress storage is unavailable.' } });
      }
      if (!result.ok) {
        return sendJson(res, 400, { error: { code: result.reason, message: 'Chapter code is invalid.' } });
      }
      return sendJson(res, 200, result.progress);
    }
  }

  if (req.method === 'GET' && url.pathname === '/api/v1/parent/children/student-001/progress') {
    if (req.headers['x-demo-parent-link'] !== 'ACTIVE') {
      return sendJson(res, 404, { code: 'RESOURCE_NOT_FOUND' });
    }
    if (!isDemoProgressStorageAvailable()) {
      return sendJson(res, 503, { error: { code: 'PROGRESS_STORAGE_UNAVAILABLE', message: 'Demo progress storage is unavailable.' } });
    }
    const progressSummary = getDemoStudentProgressSummary('student-001');
    return sendJson(res, 200, {
      studentId: 'student-001',
      displayName: 'Minh',
      className: '6A',
      linkStatus: 'ACTIVE',
      aggregate: { completionPercent: progressSummary.completionPercent, completedLessons: progressSummary.completedChapterCount, totalLessons: progressSummary.totalChapterCount, averageScore: 7.6 },
      focusKnowledgePoint: '-s/-es',
      detailPolicy: 'aggregate_only',
    });
  }

  return sendJson(res, 404, { code: 'NOT_FOUND' });
});

server.listen(port, '127.0.0.1', () => {
  console.log(`LinguaFlow backend skeleton listening on http://127.0.0.1:${server.address().port}`);
});

process.on('SIGINT', () => server.close(() => process.exit(0)));
process.on('SIGTERM', () => server.close(() => process.exit(0)));
