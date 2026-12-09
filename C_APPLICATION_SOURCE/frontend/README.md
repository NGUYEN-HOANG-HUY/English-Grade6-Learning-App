# frontend — Web App (React + TypeScript + Tailwind)

## Walking skeleton v0.4

The runnable local demo is the existing UX prototype at
`../../A_PROJECT_MANAGEMENT_DOCUMENTATION/07_Tai_lieu_ky_thuat/design/prototype/index.html`.
The backend skeleton serves this file at `/` so the team can verify the first FE → BE → AI health
boundary while the React application is built incrementally. The prototype includes chapter
selection, progressive unlocks and demo progress persistence in browser `localStorage`.

## Cấu trúc sẽ tạo (feature-based)
```
frontend/
├── src/
│   ├── app/                 # router, providers, layout theo vai trò
│   ├── features/
│   │   ├── auth/            # login, route guard
│   │   ├── student-dashboard/   # bản đồ Unit, streak lớp, ôn tập hôm nay
│   │   ├── lessons/         # nội dung Lesson, từ vựng (TTS), ngữ pháp
│   │   ├── quizzes/         # làm bài 5 loại câu hỏi, kết quả
│   │   ├── reviews/         # ôn từ vựng Leitner
│   │   ├── ai-tutor/        # panel gợi ý 3 bậc, thẻ proactive, 👍/👎
│   │   ├── teacher/         # lớp, heatmap, chi tiết HS
│   │   ├── parent-dashboard/ # tiến độ tổng hợp của HS đã liên kết
│   │   └── admin/           # người dùng, lớp, phiên bản, nội dung
│   ├── components/ui/       # Button, Card, Badge… theo UX-001
│   ├── lib/api.ts           # fetch wrapper: token, refresh, X-Request-Id, lỗi chuẩn
│   └── styles/tokens.css    # design tokens UX-001
├── tests/                   # Vitest + Testing Library
├── e2e/                     # Playwright (chạy chung E_TESTING…)
└── .env.example             # VITE_API_BASE_URL=http://localhost:4000/api/v1
```

## Quy tắc
1. **Không** tự quyết quyền: ẩn nút chỉ để tiện; Backend vẫn kiểm tra (SEC-001 §2).
2. **Không** gửi `isCorrect`/`score`; chỉ gửi `response` (ADR-003).
3. Access token giữ trong bộ nhớ, không localStorage.
4. Câu trả lời đang làm lưu tạm `localStorage` theo `attemptId` để chống mất mạng — xóa sau khi nộp.
5. Giao diện theo [UX-001](../../A_PROJECT_MANAGEMENT_DOCUMENTATION/07_Tai_lieu_ky_thuat/design/UX-001_DESIGN_SYSTEM.md); màn hình theo [UX-002](../../A_PROJECT_MANAGEMENT_DOCUMENTATION/07_Tai_lieu_ky_thuat/design/UX-002_WIREFRAMES.md) và [prototype](../../A_PROJECT_MANAGEMENT_DOCUMENTATION/07_Tai_lieu_ky_thuat/design/prototype/index.html).

## Bảng route
| Path | Vai trò | Feature |
|---|---|---|
| `/login` | public | auth |
| `/` | STUDENT | student-dashboard |
| `/lessons/:id` | STUDENT | lessons |
| `/attempts/:id` | STUDENT | quizzes + ai-tutor |
| `/reviews` | STUDENT | reviews |
| `/teacher/classes/:id` | TEACHER | teacher |
| `/parent/children/:id` | PARENT | parent-dashboard (chỉ liên kết ACTIVE) |
| `/admin/*` | ADMIN | admin |

## Phiên bản (VER-001)
v0.4 trang `/health` · v0.5 auth, admin nội dung, bản đồ Unit · v0.7 làm bài, dashboard · v0.9 ai-tutor.
