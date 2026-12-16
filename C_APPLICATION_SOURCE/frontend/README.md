# frontend — Web App (React + TypeScript + Tailwind)

Khung giao diện LinguaFlow cho WBS v2 **1.2.3.7 Khởi tạo dự án** (nhiệm vụ 1.3.3.2 "Chuẩn bị Frontend website" của TV3, xem [CR-002](../../A_PROJECT_MANAGEMENT_DOCUMENTATION/07_Tai_lieu_ky_thuat/project/CR-002_FRONTEND_TASK_MAPPING.md)).
Giao diện được dựng lại từ prototype Figma Make "English 6 – Learn & Grow" (link trong [UIUX_Figma.md](../../G_Luu_Tru/docs/BT03_PhanTich_ThietKe/BT03_PhanTich_ThietKe/UIUX_Figma.md)): mã nguồn gốc lấy từ sourcemap của bản xem trước, lưu ở `G_Luu_Tru/figma-make-export/`; ảnh và âm thanh mẫu ở `public/`.
Hiện **chưa nối API**: dữ liệu mẫu lưu trong `localStorage` của trình duyệt, chấm điểm bằng bộ chấm mẫu chỉ để hiển thị (xem Quy tắc 2). Ứng dụng chạy chính vẫn là `../app` (cổng 4100).

## Technology Stack

Quyết định và lý do: [ADR-008](../../A_PROJECT_MANAGEMENT_DOCUMENTATION/07_Tai_lieu_ky_thuat/architecture/adr/ADR-008_frontend-react-vite-blue-theme.md) (trạng thái Proposed, chờ nhóm duyệt).

| Thành phần | Công nghệ | Phiên bản |
|---|---|---|
| Giao diện | React | 19.3 |
| Ngôn ngữ | TypeScript (`tsc --noEmit`) | 7.0 |
| Dev server, build | Vite + @vitejs/plugin-react | 8.4 / 6.3 |
| CSS | CSS của Figma Make trong `src/index.css` + Tailwind CSS (`@tailwindcss/vite`) | 4.3 |
| Điều hướng | React Router, data mode (`createBrowserRouter`) | 8.5 |
| Icon | lucide-react (như Figma Make) | 1.9 |
| Kiểm thử | Vitest + jsdom + Testing Library | 5.1 / 31.3 / 16.3 |
| Môi trường | Node.js | ≥ 22.22 |

Không dùng ESLint, thư viện state hay UI kit. Mã Figma viết bằng JSX/JS (`allowJs`, không kiểm tra kiểu); tệp mới viết TypeScript.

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
├── public/                  # Ảnh và âm thanh mẫu từ Figma Make (Unit 1–6)
└── src/
    ├── main.tsx, App.jsx    # Router, khung học sinh (sidebar, header, breadcrumb)
    ├── index.css            # CSS Figma + lớp sàn UX-001 (chữ ≥ 14 px, nút ≥ 44 px) ở cuối tệp
    ├── welcome.jsx, auth-pages.jsx          # Trang giới thiệu, Đăng nhập, Đăng ký
    ├── dashboard.jsx, curriculum.jsx, learn.jsx, review.jsx   # Trang chủ, Chương trình, Unit/bài học, Review
    ├── progress-page.jsx, library.jsx       # Tiến độ, Lịch sử, Từ vựng, Tài khoản
    ├── exercise-*.jsx, exercise-engine.js   # Làm bài, kết quả, bộ chấm mẫu
    ├── *-content.js, catalog.js, mock-curriculum.js   # Học liệu mẫu tự biên soạn
    ├── session.jsx, store.jsx, demo-auth.js # Phiên dùng thử, dữ liệu học sinh (localStorage)
    ├── role-pages.jsx       # Giáo viên, Phụ huynh, Quản trị (thêm ngoài Figma)
    └── App.test.tsx         # Test route, vai trò, h1, bộ chấm mẫu
```

## Bảng route

Đường dẫn tiếng Việt theo Figma Make.

| Path | Vai trò | Trang |
|---|---|---|
| `/` | public | Giới thiệu |
| `/dang-nhap`, `/dang-ky` | public | Đăng nhập (có "Dùng tài khoản mẫu" và lối vào 3 vai trò khác), Đăng ký |
| `/hoc` | STUDENT | Trang chủ học sinh |
| `/chuong-trinh`, `/chuong-trinh/:unitId`, `/chuong-trinh/:unitId/:lessonId` | STUDENT | Chương trình 12 Unit, Unit, bài học (`?hoat-dong=`) |
| `/chuong-trinh/on-tap/:reviewId` | STUDENT | Review |
| `/tien-do`, `/lich-su`, `/lich-su/:attemptId` | STUDENT | Tiến độ, Lịch sử, Kết quả |
| `/tu-vung`, `/tai-khoan` | STUDENT | Từ vựng, Tài khoản |
| `/giao-vien`, `/phu-huynh`, `/quan-tri` | TEACHER, PARENT, ADMIN | Trang chủ theo vai trò (dữ liệu mẫu) |
| khác | — | Không tìm thấy trang |

Trang học sinh cần phiên dùng thử; chưa có thì chuyển về `/dang-nhap`. Trang 3 vai trò khác chưa kiểm tra đăng nhập (chờ API).

## Quy tắc
1. **Không** tự quyết quyền: ẩn nút chỉ để tiện; Backend vẫn kiểm tra (SEC-001 §2).
2. **Không** gửi `isCorrect`/`score`; chỉ gửi `response` (ADR-003). `gradeExercise` trong `exercise-engine.js` là bộ chấm mẫu chỉ để hiển thị khi chưa có API; khi nối API, điểm lấy từ module `scoring` của server và bỏ hàm này.
3. Access token giữ trong bộ nhớ, không localStorage.
4. Câu trả lời đang làm lưu tạm `localStorage` theo `attemptId` để chống mất mạng — xóa sau khi nộp.
5. Giao diện theo [UX-001](../../A_PROJECT_MANAGEMENT_DOCUMENTATION/07_Tai_lieu_ky_thuat/design/UX-001_DESIGN_SYSTEM.md) (riêng màu theo Figma Make: `#2563eb`); nút ≥ 44 px, chữ học sinh ≥ 16 px, WCAG AA, chữ tiếng Anh gắn `lang="en"`.
6. Nối API sau: proxy `/api` của Vite tới `http://127.0.0.1:4100` phải đổi cả **Host** lẫn **Origin**, vì `app/server.mjs` từ chối Host/Origin khác `127.0.0.1:4100`.

## Phiên bản (VER-001)
v0.4 trang `/health` · v0.5 auth, admin nội dung, bản đồ Unit · v0.7 làm bài, dashboard · v0.9 ai-tutor.
