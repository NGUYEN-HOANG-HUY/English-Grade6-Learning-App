# Runbook — Ngày demo / bảo vệ đồ án

## T-1 ngày
- [ ] Máy demo checkout đúng tag `v1.0.0`; DB đã seed; backup `backup_v1.0.0.sql`
- [ ] `ollama pull` sẵn mô hình; chạy thử 3 gợi ý để "làm nóng"
- [ ] Sạc pin, tắt cập nhật Windows, tắt thông báo
- [ ] Mở sẵn 4 cửa sổ trình duyệt (ẩn danh) cho HS / GV / Parent / Admin; dùng tài khoản và liên kết giả đã xác minh
- [ ] In danh sách tài khoản demo (dữ liệu giả)

## T-30 phút
- [ ] Khởi động PostgreSQL → Backend → AI Service → Frontend
- [ ] Smoke test DEP-002 §3

## Kịch bản demo 12 phút
| Phút | Nội dung | Điểm nhấn kiến trúc |
|---|---|---|
| 0–2 | Vấn đề + định vị (DOC-003 §5) | Khác biệt so với đối thủ |
| 2–5 | HS: bản đồ Unit → Lesson → Quiz → sai 2 lần → AI gợi ý | Answer Guard, Proactive Rule |
| 5–7 | Nộp bài → Backend chấm → giải thích | ADR-003 |
| 7–8 | GV: heatmap knowledge point | Analytics theo điểm kiến thức |
| 8–9 | Parent: xem tiến độ tổng hợp của HS đã liên kết | RBAC, kiểm tra phạm vi Parent–Student |
| 9–10 | Admin: clone → publish phiên bản B → attempt cũ không đổi | ADR-002 Curriculum Versioning |
| 10–11 | **Tắt AI Service** trước hội đồng → hệ thống vẫn chạy | Local-first, fallback |
| 11–12 | `lf-dev analyze` + audit log | AI Dev Assistant an toàn |

## Sự cố và cách xử lý
| Sự cố | Xử lý ngay |
|---|---|
| Ollama quá chậm | Chuyển sang phần "tắt AI" sớm hơn — biến sự cố thành minh chứng fallback |
| Backend lỗi | Khởi động lại; nếu vẫn lỗi: rollback tag `v1.0.0-rc.N` (DEP-002 §2) |
| Mất mạng | Hệ thống chạy local, không ảnh hưởng |
| Máy demo hỏng | Máy dự phòng của thành viên 2 đã cài sẵn cùng tag |
