# MAN104 – BT01, BT02, WBS (Nhóm 02, EngKid6) · v2.0 · 10/12/2026

Việc **PM-01** trong Week01_TaskAssignment: đối chiếu BT01, BT02, WBS với MVP đã thống nhất và cập nhật nội dung, giữ cấu trúc template của giảng viên (`Template_BT01_KhoiTaoDuAn.docx`, `Baseline_README.md`, `WBS_README.md`, file mẫu `1211060327_BT02_WBS.csv`).

| File | Nội dung v2.0 |
|---|---|
| `Nhom02_BT01_ProjectIntroduction_English6_v2.docx` | Giữ khung 3.1–3.6 và Phụ lục. Cập nhật vấn đề, giá trị, 13 chức năng Must, giả định và ràng buộc 4 tuần, bên liên quan (học sinh là tác nhân duy nhất), 5 ràng buộc, vòng đời, C1–C6, rủi ro N1–N8, A1–A6 |
| `Nhom02_BT02_ScopeBaseline_English6_v2.docx` | Giữ khung 4.1–4.5. Cập nhật SOW, D1–D6, ngoài phạm vi W01–W09, Charter, mốc M1–M5, bảng WBS, WBS Dictionary 10 gói, quy tắc 100% |
| `Nhom02_BT02_WBS_English6_v2.csv` | 14 cột theo file mẫu; 6 nhóm cấp 2 theo WBS_README; 46 dòng |

## Nguồn số liệu
- **Phạm vi:** BusinessAnalysis.xlsx v0.2 của nhóm, sheet MVP Scope (M01–M13 Must; S, C chỉ làm khi còn năng lực; W01–W09 ngoài phạm vi). Tác nhân duy nhất là học sinh.
- **Việc tuần 1, người làm, tiêu chí:** Week01_TaskAssignment (BA-01 … TD-06). Member 01/02/03 được hiểu là TV1/TV2/TV3.
- **Effort chức năng M01–M13:** cột Effort của MVP Scope (BA ghi là ước đoán). M13 (4 người-ngày) được tách thành 3 kiểm thử + 1 triển khai.
- **Effort tự ước đoán (PM-01), ghi rõ trong cột Notes:** việc tuần 1 tính theo mức ưu tiên (Critical 1, High 0,5 người-ngày); LOE theo dõi tiến độ 0,5 người-ngày/tuần; 1.6 Bàn giao 1 người-ngày.
- **Đơn giá:** Charter BT02 v1 (TV1 55.000, TV2 65.000, TV3 50.000 VNĐ/giờ). Chi phí ngoài nhân công và dự phòng chưa ước lượng (PM-02).
- **ScheduleID:** dùng chữ cái A, B, … như file mẫu; DurationDays = làm tròn lên effort (một Owner). Ngày cụ thể và Gantt do PM-02 lập.

## Kết quả và điểm cần nhóm quyết định
- Tổng **54 người-ngày** (432 giờ: TV1 112, TV2 176, TV3 144), chi phí nhân công 24.800.000 VNĐ giả lập.
- Năng lực ước tính **36 người-ngày** (3 người × 4 tuần × 5 ngày × 0,6) → **thiếu 18 người-ngày**. Chỉ riêng 13 Must đã là 37,5 người-ngày. Cần chốt D5 (hệ số khả dụng thật) hoặc lập CR giảm Must (rủi ro N1).
- TV2 tải cao nhất (176 giờ) → PM-02 cân tải (N6).
- Mốc M2–M4 là dự kiến; PM-02 chốt ngày.
- Trang bìa: TV1 và TV2 cùng MSSV `2380610584` (giữ nguyên, chờ TV2 xác nhận).

## Lịch sử
- v2.0 (10/12/2026): cập nhật nội dung theo MVP 4 tuần (PM-01).
- Trước đó (commit `c3ffd37`, chưa push): chỉ đổi WBS v1 sang 14 cột, sửa mã mốc `1.10`. Nội dung v1 (60 ngày, 6 module, 3 vai trò) nằm ở kho nhóm.
