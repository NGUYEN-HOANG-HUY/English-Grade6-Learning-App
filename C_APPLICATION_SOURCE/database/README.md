# database — PostgreSQL, Prisma schema, migration, seed

## Nội dung
| Đường dẫn | Mô tả | Trạng thái |
|---|---|---|
| [prisma/schema.draft.prisma](prisma/schema.draft.prisma) | Bản nháp Prisma từ [DB-001](../../A_PROJECT_MANAGEMENT_DOCUMENTATION/07_Tai_lieu_ky_thuat/architecture/DB-001_ERD.md), gồm liên kết Parent–Student và phân kỳ năm học/HK I–II/Tập 1–2 | Draft — đổi tên thành `schema.prisma` ở WP `K`; chưa có migration |
| `prisma/migrations/` | Tạo bởi `prisma migrate dev` | từ v0.4 |
| `seed/` | Seed dữ liệu giả + học liệu Unit 1–2 từ `D_EDUCATIONAL_CONTENT/sample-content` | từ v0.7 (WP `AM`) |

## Phiên bản Prisma
Schema nháp đã được kiểm tra hợp lệ bằng trình phân tích schema của Prisma (bản 8.x). Từ Prisma 7, chuỗi kết nối nằm trong `prisma.config.ts` thay vì `datasource.url`. Nhóm chốt phiên bản Prisma ổn định tại WP `K` và ghi vào `package.json` (không dùng bản `-rc`).

## Quy tắc (VER-001 §4.2)
1. Không sửa migration đã merge; thay đổi phá vỡ theo expand → migrate → contract.
2. Tên migration mô tả rõ: `add_vocabulary_reviews`, `add_class_streaks`.
3. Seed chỉ dùng dữ liệu giả (`Học sinh 01`, `s_0001`) — không dữ liệu thật.
4. Trước mỗi tag phần mềm: migrate trên DB sạch và DB có dữ liệu phiên bản trước.

## Phân kỳ học tập

Mặc định trong cấu hình demo: `SEMESTER_1 → T1` và `SEMESTER_2 → T2`. Bảng
`semester_book_volumes` cho phép trường thay đổi mapping theo năm học mà không sửa nội dung đã
`PUBLISHED`. `units.textbook_volume_id` phải cùng bộ sách với `curriculum_versions.textbook_id`.

`student_unit_progress` là bảng đích cho production. Walking skeleton hiện lưu dữ liệu demo bằng
JSON thay thế nguyên tử tại `C_APPLICATION_SOURCE/backend/data/student-unit-progress.json` để tiến
độ còn sau khi khởi động lại backend. Service chỉ cho phép chuyển trạng thái theo thứ tự
`LOCKED → ACTIVE → COMPLETED`; khi chuyển sang Prisma phải kiểm tra phiên bản curriculum trong
transaction.

## Chạy PostgreSQL nhanh (Docker)
```bash
docker run -d --name lf-postgres -e POSTGRES_USER=linguaflow -e POSTGRES_PASSWORD=linguaflow \
  -e POSTGRES_DB=linguaflow -p 5432:5432 postgres:16
```
Hoặc dùng [docker-compose.example.yml](../../F_DEPLOYMENT_AND_OPERATIONS/docker/docker-compose.example.yml).
