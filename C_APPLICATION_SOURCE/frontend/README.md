# frontend — Web App (React + TypeScript + Tailwind)

Khung giao diện LinguaFlow cho WBS v2 **1.2.3.7 Khởi tạo dự án** (nhiệm vụ 1.3.3.2 "Chuẩn bị Frontend website" của TV3, xem [CR-002](../../A_PROJECT_MANAGEMENT_DOCUMENTATION/07_Tai_lieu_ky_thuat/project/CR-002_FRONTEND_TASK_MAPPING.md)).
Hiện **chưa nối API**: dữ liệu tĩnh, đăng nhập chỉ chọn vai trò. Ứng dụng chạy chính vẫn là `../app` (cổng 4100).
Prototype HTML cũ (UX-002) vẫn ở `../../A_PROJECT_MANAGEMENT_DOCUMENTATION/07_Tai_lieu_ky_thuat/design/prototype/index.html`, do backend skeleton cổng 4000 phục vụ.

## Technology Stack

Quyết định và lý do: [ADR-008](../../A_PROJECT_MANAGEMENT_DOCUMENTATION/07_Tai_lieu_ky_thuat/architecture/adr/ADR-008_frontend-react-vite-blue-theme.md) (trạng thái Proposed, chờ nhóm duyệt).

| Thành phần | Công nghệ | Phiên bản |
|---|---|---|
| Giao diện | React | 19.3 |
| Ngôn ngữ | TypeScript (`tsc --noEmit`) | 7.0 |
| Dev server, build | Vite + @vitejs/plugin-react | 8.4 / 6.3 |
| CSS | Tailwind CSS (`@tailwindcss/vite`, token trong `@theme`) | 4.3 |
| Điều hướng | React Router, declarative mode | 8.5 |
| Kiểm thử | Vitest + jsdom + Testing Library | 5.1 / 31.3 / 16.3 |
| Môi trường | Node.js | ≥ 22.22 |

Không dùng ESLint, thư viện state hay UI kit ở bước này.

## Cài đặt và chạy

~~~powershell
Set-Location 'D:\English-Grade6-Learning-App\C_APPLICATION_SOURCE\frontend'
npm.cmd install
npm.cmd run dev
~~~

Mở [http://127.0.0.1:5173/](http://127.0.0.1:5173/). Từ thư mục gốc repo có thể chạy `npm.cmd run frontend:dev`.

| Lệnh | Việc |
|---|---|
| `npm run dev` | Dev server cổng 5173 (127.0.0.1) |
| `npm test` | Test điều hướng: mỗi trang chính hiện đúng, menu và luồng học sinh chạy, 404 |
| `npm run typecheck` | Kiểm tra kiểu |
| `npm run build` | Typecheck rồi build ra `dist/` (không commit) |

## Cấu trúc hiện có

```
frontend/
├── index.html
├── vite.config.ts           # React, Tailwind, cổng 5173, Vitest jsdom
└── src/
    ├── main.tsx             # BrowserRouter
    ├── app/                 # AppRoutes (bảng route), Layout theo vai trò, Logo, nav, 404, test
    ├── features/
    │   ├── auth/            # Đăng nhập, Đăng ký
    │   ├── student-dashboard/   # Trang chủ 16 chương, Tiến độ
    │   ├── lessons/         # Trang chương, danh sách 16 chương (tạm copy từ app/learning.mjs)
    │   └── quizzes/         # Bài kiểm tra, Kết quả
    ├── components/ui/       # Class dùng chung (nút, thẻ, ô nhập), PlannedPage
    └── styles/tokens.css    # Màu xanh nước biển – trắng (ADR-008)
```

Thư mục sẽ thêm khi có việc: `features/reviews`, `features/ai-tutor`, `features/teacher`, `features/parent-dashboard`, `features/admin`, `lib/api.ts`, `e2e/`.

## Bảng route

Đường dẫn tiếng Việt theo Figma Make (ví dụ `/dang-ky`); thay cho bảng tiếng Anh dự kiến trước đây (`/login`, `/lessons/:id`, `/attempts/:id`, `/teacher/classes/:id`, `/parent/children/:id`, `/admin/*`).

| Path | Vai trò | Trang | Trạng thái |
|---|---|---|---|
| `/dang-nhap` | public | Đăng nhập, chọn vai trò | Khung |
| `/dang-ky` | public | Đăng ký học sinh | Khung |
| `/` | STUDENT | 16 chương theo Tập 1, Tập 2 | Khung |
| `/chuong/:id` | STUDENT | Từ vựng, Ngữ pháp, 4 kỹ năng | Khung |
| `/chuong/:id/kiem-tra` | STUDENT | Bài kiểm tra | 1 câu mẫu |
| `/chuong/:id/ket-qua` | STUDENT | Kết quả, chương tiếp theo | Khung |
| `/tien-do` | STUDENT | Tiến độ của em | Khung |
| `/tai-khoan` | STUDENT | Tài khoản | Trang dự kiến |
| `/giao-vien` | TEACHER | Lớp học của tôi | Trang dự kiến |
| `/phu-huynh` | PARENT | Tiến độ của con (chỉ liên kết ACTIVE) | Trang dự kiến |
| `/quan-tri` | ADMIN | Quản trị | Trang dự kiến |
| khác | — | Không tìm thấy trang | Có |

## Quy tắc
1. **Không** tự quyết quyền: ẩn nút chỉ để tiện; Backend vẫn kiểm tra (SEC-001 §2).
2. **Không** gửi `isCorrect`/`score`; chỉ gửi `response` (ADR-003).
3. Access token giữ trong bộ nhớ, không localStorage.
4. Câu trả lời đang làm lưu tạm `localStorage` theo `attemptId` để chống mất mạng — xóa sau khi nộp.
5. Giao diện theo [UX-001](../../A_PROJECT_MANAGEMENT_DOCUMENTATION/07_Tai_lieu_ky_thuat/design/UX-001_DESIGN_SYSTEM.md) (riêng màu theo ADR-008); nút ≥ 44 px, chữ học sinh ≥ 16 px, WCAG AA, chữ tiếng Anh gắn `lang="en"`.
6. Nối API sau: proxy `/api` của Vite tới `http://127.0.0.1:4100` phải đổi cả **Host** lẫn **Origin**, vì `app/server.mjs` từ chối Host/Origin khác `127.0.0.1:4100`.

## Phiên bản (VER-001)
v0.4 trang `/health` · v0.5 auth, admin nội dung, bản đồ Unit · v0.7 làm bài, dashboard · v0.9 ai-tutor.
