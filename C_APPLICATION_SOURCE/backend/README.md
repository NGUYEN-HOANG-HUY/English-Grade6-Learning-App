# backend — API Server (Modular Monolith, Node.js + Express + TypeScript)

## Entry point dùng chung

Theo lựa chọn ngày 07/12/2026, `npm start` và `npm run dev` tại đây mở
`../../Nhom2_QLDACNTT/app/server.mjs`, cổng 4100, cùng SQLite của kho nhóm.
Chức năng mới chỉ triển khai tại app. Cần checkout kho nhóm ở đúng vị trí.
Không sao chép mã hoặc database vào thư mục backend.

Phần dưới mô tả skeleton lịch sử. Chạy rõ `npm run legacy:dev` để xem lại
ở cổng 4000. JSON tiến độ cũ được giữ nguyên, không tự nhập vào SQLite.

## Walking skeleton v0.4

`src/server.mjs` is a dependency-free local skeleton used to verify the FE → BE → AI health
boundary before the Express/TypeScript modules are introduced. It serves the existing UX prototype
at `/`, exposes `/api/v1/health`, returns the configured demo mapping `Học kỳ I → Tập 1` and
`Học kỳ II → Tập 2` at `/api/v1/curriculum/terms`, and protects the demo parent progress endpoint
behind an `ACTIVE` link header. It uses mock data and is not a production authentication layer.
The curriculum term map is exposed through the module boundary at
`src/modules/curriculum/index.mjs`; it is intentionally a mock provider until Prisma is enabled.
Student chapter progress is exposed through `src/modules/progress/index.mjs` with GET progress,
POST idempotent chapter completion and DELETE demo reset endpoints. These endpoints require the
`x-demo-student-id: student-001` demo header and persist demo state atomically to
`data/student-unit-progress.json` so it survives backend restarts. The data file is ignored by Git.
The parent aggregate endpoint reuses the same progress module and continues to enforce the
`x-demo-parent-link: ACTIVE` scope check. PostgreSQL/Prisma is still the planned production store.

Run the historical skeleton from this folder with `npm run legacy:dev`.

The local HTTP boundary accepts only loopback hosts and origins on this backend's port.
Open the prototype through the backend URL, not as a file or from another development port.
Malformed URL encoding returns HTTP 400. Unknown hosts and unrelated origins return HTTP 403.
Health returns HTTP 503 when progress storage is unavailable. Demo headers still provide
mock scope only; these checks do not implement production authentication.

Run `npm run smoke` with the local AI service on port 8000. The script starts its own
backend on a free loopback port and uses a temporary progress file. Completion and
reset requests only target that instance. The demo on port 4000 can stay open.

Every saved student must have exactly two semesters. Completed chapters must follow
the curriculum from the start, including reviews. The active chapter is the next
item, or `null` after the last review. Invalid records block progress reads and
writes (HTTP 503). Preserve the file and correct it before restarting the backend.

## Cấu trúc sẽ tạo
```
backend/
├── src/
│   ├── app.ts                 # express app, middleware chung
│   ├── server.ts              # khởi động, graceful shutdown
│   ├── config/env.ts          # đọc + validate biến môi trường bằng zod
│   ├── common/
│   │   ├── middleware/        # requestId, authenticate, authorize, validate, errorHandler, rateLimit
│   │   ├── errors.ts          # AppError + mã lỗi API-001
│   │   └── audit.ts           # ghi audit_logs
│   └── modules/
│       ├── auth/  user/  role/  class/  parent-links/
│       ├── curriculum/        # textbook, version (clone/validate/publish), unit
│       ├── lessons/           # lesson, vocabulary, knowledge point, resource
│       ├── exercises/         # exercise, question, option, template engine (DOC-003 §3.4)
│       ├── quizzes/           # attempt start/save/submit
│       ├── scoring/           # chấm 5 loại câu hỏi — nơi DUY NHẤT ghi điểm
│       ├── progress/          # tiến độ, leitner.ts, streak, proactive rule
│       ├── teacher/           # overview, heatmap
│       ├── parent/            # tiến độ tổng hợp; tái sử dụng Progress service, chỉ đọc
│       ├── admin/
│       └── ai-integration/    # context bundle, answer guard lớp 1, fallback, client
├── tests/                     # Vitest + Supertest (unit + integration với DB test)
└── .env.example
```

Mỗi module:
```
modules/scoring/
├── index.ts              # API công khai của module (module khác chỉ import từ đây)
├── scoring.routes.ts
├── scoring.controller.ts
├── scoring.service.ts
├── scoring.repository.ts
├── scoring.schemas.ts    # zod
└── scoring.test.ts
```

## Quy tắc (xem ADR)
| Quy tắc | Nguồn |
|---|---|
| Module chỉ gọi nhau qua `index.ts`, không vòng | ADR-001 |
| Nội dung PUBLISHED bất biến → `409 VERSION_IMMUTABLE` | ADR-002 |
| Chỉ `scoring` ghi `is_correct`, `score` | ADR-003 |
| Attempt chưa nộp: bundle gửi AI không có đáp án | ADR-005 |
| Mọi truy vấn tài nguyên có kiểm tra sở hữu/phạm vi | SEC-001 §2 |
| Parent chỉ đọc tiến độ của quan hệ ACTIVE; link do Admin/GV lớp xác minh | FR-P-01..03, SEC-001 |

## Biến môi trường (`.env.example`)
```
PORT=4000
DATABASE_URL=postgresql://linguaflow:linguaflow@localhost:5432/linguaflow
JWT_SECRET=change-me
CORS_ORIGIN=http://localhost:5173
AI_SERVICE_URL=http://localhost:8000
AI_INTERNAL_KEY=change-me
AI_TIMEOUT_MS=20000
```
