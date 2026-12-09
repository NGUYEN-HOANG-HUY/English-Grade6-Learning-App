# DEP-002 — Phát hành, nâng cấp và quay lui

| Thuộc tính | Giá trị |
|---|---|
| Phiên bản | v0.1 — 2026-12-01 |
| Căn cứ | [VER-001 §4–6](../A_PROJECT_MANAGEMENT_DOCUMENTATION/07_Tai_lieu_ky_thuat/project/VER-001_VERSION_ARCHITECTURE.md) |

## 1. Quy trình phát hành một phiên bản (ví dụ `v0.7.0`)
1. Tạo `release/0.7.0` từ `develop`; chỉ sửa lỗi trên nhánh này.
2. Chạy Definition of Done (VER-001 §5).
3. Sao lưu DB máy demo: `pg_dump -U linguaflow linguaflow > backup_v0.5.0.sql`.
4. Merge vào `main`, tag `v0.7.0`, viết release note theo mẫu VER-001 §6.
5. Trên máy demo: `git checkout v0.7.0` → `npm ci` → `npx prisma migrate deploy` → seed bổ sung (nếu có) → khởi động lại.
6. Smoke test (bảng §3). Merge ngược `main` → `develop`.

## 2. Quay lui (rollback)
| Tình huống | Cách làm | Thời gian mục tiêu |
|---|---|---|
| Lỗi chỉ ở mã, không đổi schema | `git checkout <tag trước>` + khởi động lại | ≤ 5 phút |
| Có migration mới | Khôi phục `backup_<tag trước>.sql` + checkout tag trước | ≤ 15 phút |
| Lỗi do AI | Admin tắt AI (công tắc) — không cần triển khai lại | ≤ 1 phút |
| Lỗi nội dung phiên bản học liệu | Gán lớp về phiên bản học liệu trước (ADR-002) | ≤ 2 phút |

## 3. Smoke test sau triển khai
| # | Kiểm tra | Đạt |
|---|---|---|
| 1 | Health BE/DB/AI | ☐ |
| 2 | Đăng nhập 4 vai trò | ☐ |
| 3 | HS mở Lesson Unit 1, làm Quiz, nhận điểm | ☐ |
| 4 | HS bấm Gợi ý 1 | ☐ |
| 5 | GV xem heatmap lớp 6A | ☐ |
| 6 | Admin xem danh sách phiên bản học liệu | ☐ |
| 7 | Parent xem tiến độ tổng hợp của HS có liên kết ACTIVE | ☐ |

## 4. Triển khai lên máy chủ (tùy chọn, sau MVP)
Nếu cần URL công khai cho hội đồng: một VPS sinh viên hoặc dịch vụ miễn phí cho FE + BE + PostgreSQL; AI Service + Ollama vẫn chạy trên laptop (cần cấu hình đường hầm an toàn) hoặc tắt AI trên bản công khai. Ghi quyết định vào ADR mới trước khi làm.
