# LinguaFlow ERD Studio

Sơ đồ dữ liệu logic của LinguaFlow. Các bảng trong sơ đồ này là thiết kế đề xuất cho v0.3
Design Baseline, chưa phải migration cơ sở dữ liệu.

- `silver/tables/identity/` chứa bảng tài khoản, lớp và liên kết quyền.
- `silver/tables/catalog/` chứa năm học, học kỳ, bộ sách và ánh xạ Tập 1/Tập 2.
- `silver/relationships/silver.dbml` chứa quan hệ giữa các bảng.
- `silver/diagrams/identity-access.dbml` là sơ đồ truy cập và thành viên lớp.
- `silver/diagrams/curriculum-term.dbml` là sơ đồ phân kỳ học tập.

Không lưu bản ghi học sinh thật trong các tệp ERD.
