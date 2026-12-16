# LinguaFlow Project Discovery Report

**Ngày khảo sát:** 2026-12-06
**Phạm vi:** đọc cấu trúc, hướng dẫn dự án, tài liệu kiến trúc/bảo mật, đặc tả AI Development Assistant, kiểm kê file mã nguồn và kiểm kê tài liệu thành viên. Dataset được xác định là corpus demo/tham khảo cho nghiên cứu nội bộ. Không đưa tệp raw vào Graphify hoặc phát hành lại nội dung gốc.

## 1. Tóm tắt

LinguaFlow hiện là **baseline tài liệu kèm walking skeleton chạy cục bộ**, chưa phải MVP production. Kiến trúc mục tiêu vẫn là frontend React/TypeScript, backend Node/Express/Prisma, PostgreSQL và AI Tutor Python/FastAPI qua Ollama. Walking skeleton hiện dùng backend Node dependency-free, AI FastAPI mock và prototype HTML; các module production, DB thật và CI vẫn đang mở.

Graphify `0.9.123` đã được chạy với corpus tài liệu kỹ thuật đã lọc. Đồ thị có 324 nút, 436 liên kết và 31 nhóm chủ đề. Kết quả nằm trong `graphify-out/graph.json`, `graphify-out/GRAPH_REPORT.md` và `graphify-out/graph.html`. Nội dung SGK, audio, kho lưu trữ, `.env*`, `Nhom2_QLDACNTT` và dữ liệu cá nhân không được lập chỉ mục.

## 2. Hiện trạng đã xác minh

| Hạng mục | Kết quả |
|---|---|
| Source tree | Có backend walking skeleton, AI FastAPI mock, package manifest và smoke script; frontend production vẫn chưa dựng |
| Database | Có `database/prisma/schema.draft.prisma` với mô hình Parent và phân kỳ năm học/HK/Tập; chưa có migration/seed |
| Frontend/backend/AI | Prototype HTML chạy qua backend; backend có health, curriculum terms và parent scope demo; AI mock có health/tutor |
| Kiểm thử/CI | Smoke test local đã chạy đạt; chưa có full unit/integration/E2E hoặc `.github/workflows` |
| Graphify | CLI 0.9.123; đồ thị đã dựng với 324 nút, 436 liên kết, 31 nhóm; chi phí token thực tế chưa đo được |
| Git | Nhánh `docs/competitor-analysis-erd`; có thay đổi README, file `docs/` bị đánh dấu xóa và nhiều thư mục/tệp chưa theo dõi trước khi cập nhật lần này. Giữ nguyên các trạng thái đó |
| Tài liệu học liệu | `Nhom2_QLDACNTT/dataset` chứa PDF SGK, DOCX từ vựng và audio để demo/tham khảo nội bộ. Tệp raw chưa đưa vào graph; có thể dùng phần cần thiết cho mô hình nội dung với nguồn được ghi rõ |
| Tài liệu thành viên | Có BT01, BT02, WBS trong `Nhom2_QLDACNTT/TaiLieuThanhVienTrongNhom/docs`; các tệp này được giữ nguyên và đối chiếu ở mức kiểm kê. Bản tài liệu kỹ thuật chuẩn ở thư mục gốc được ưu tiên |

## 3. Kiến trúc và phạm vi

Tài liệu đề xuất Modular Monolith ở backend, frontend gọi REST API, backend dùng Prisma/PostgreSQL và gọi AI Tutor stateless. AI Tutor và AI Development Assistant được tách riêng. Các bất biến thiết kế gồm backend kiểm tra quyền/phạm vi, backend chấm điểm, không đưa đáp án vào ngữ cảnh AI trước khi nộp và không sửa học liệu đã publish.

Đây là **thiết kế được ghi trong tài liệu**, chưa được xác minh trong implementation. Người dùng đã duyệt đưa Parent/Guardian vào MVP; SRS, Use Cases, WBS, phân quyền, API, ERD/schema nháp, UI và test cases đã được cập nhật theo hướng chỉ đọc tiến độ của HS có liên kết ACTIVE do nhà trường xác minh. Hai WBS work package mới chưa có effort/duration; nhóm cần phân bổ lại lịch trước khi chốt Baseline. Lộ trình tài liệu vẫn là 10 tuần; mốc thảo luận trước đó là hoàn thành 03/01/2027, chấm 06/01/2027.

## 4. AI Development Assistant

### Đã có trong thiết kế

- Prompt hệ thống, prompt tác vụ, policy allow/deny, tool spec, audit log và kiến trúc Human Approval.
- Policy đặt mặc định hỏi khi ghi/chạy lệnh, deny khi không khớp, chặn secrets, migration, package lock và thao tác phá hủy.
- Không có agent source; không thể xác minh parser, enforcement của policy, redaction, audit integrity hay xác nhận diff trong runtime.

### Cải tiến tài liệu đã thực hiện

- Nâng giao thức prompt lên `dev_system_v2`: loại trường `thought`, chỉ cho `rationale` ngắn; phân tầng nguồn chỉ dẫn và nội dung dữ liệu; yêu cầu bằng chứng, giới hạn công cụ, duyệt đúng diff và không tuyên bố kiểm thử chưa chạy.
- Bổ sung `discover_v1`; cập nhật tác vụ phân tích, test, review và hỏi mã để coi log/diff/câu hỏi là dữ liệu không đáng tin và phân biệt implementation với tài liệu.
- Bổ sung hợp đồng runtime cho schema validation, canonical path/symlink, deny-by-default, chạy lệnh không qua shell, redaction trước model/log và duyệt lại khi diff đổi.

Các mục trên là **yêu cầu thiết kế**, không thay thế policy enforcement ở runtime. Chưa sửa `policy.yaml` vì policy hiện đã đặt ranh giới bảo vệ và đặc tả cấm agent tự sửa policy.

## 5. Rủi ro và kế hoạch ưu tiên

| Ưu tiên | Rủi ro/thiếu hụt | Bước đề xuất |
|---|---|---|
| P0 | Chưa có source, package manifest, test hoặc CI; không thể build/kiểm chứng bảo mật | Chốt phạm vi/WBS và hoàn thành walking skeleton trước khi triển khai tính năng |
| P0 | Phạm vi Parent đã được người dùng duyệt nhưng chưa được GVHD phê duyệt; WBS bổ sung việc chưa ước lượng | Nhóm/GVHD duyệt yêu cầu và cân đối effort/duration; nếu Baseline đã được chốt, ghi CR |
| P1 | Prompt/policy mới chỉ là tài liệu; runtime có thể không thực thi hạn chế | Khi xây agent, triển khai schema validator, path containment kể cả symlink, deny-by-default, process isolation và human approval phía ứng dụng |
| P1 | Chưa có test cho prompt injection, sai schema, path traversal, command bypass, secret redaction và approval | Tạo test với MockProvider trước khi bật tool ghi/chạy lệnh; kiểm tra deny và lỗi runtime |
| P1 | Dataset demo có SGK/audio và bản sao, có rủi ro ingest hoặc phát hành quá phạm vi nghiên cứu | Chỉ dùng phần cần thiết cho demo nội bộ, giữ nguồn, không phát hành lại và không đưa tệp raw vào Graphify |
| P2 | Graphify có thể lỗi thời khi tài liệu kỹ thuật thay đổi và phát sinh artifact/chi phí xử lý | Chỉ cập nhật theo corpus thay đổi; loại secrets, dữ liệu học sinh và tài liệu không được phép khỏi corpus |
| P2 | Chưa có quy trình freshness graph và đồng bộ sau thay đổi source | Khi graph được duyệt, lưu metadata phiên bản/commit, kiểm tra file thay đổi và báo graph stale nếu chưa cập nhật |

## 6. Kiểm chứng và giới hạn

- Đã kiểm kê file và đọc tài liệu chỉ mục/thiết kế liên quan. Dataset được giữ ở dạng tham khảo nội bộ và chưa đưa tệp raw vào Graphify.
- Không chạy test/build: source tree chưa có mã/test/manifest để chạy.
- Đã kiểm tra Graphify và dựng đồ thị tài liệu kỹ thuật. Truy vấn `UC-P01` tìm thấy các nút về vai trò phụ huynh, liên kết ACTIVE, API và dashboard.
- Đã kiểm tra prototype HTML bằng HTTP 200 và kiểm tra cú pháp JavaScript. Máy chủ prototype chạy cục bộ ở cổng 4174 khi được yêu cầu.
- Đã chạy syntax check Node/Python và smoke test: `SMOKE_OK backend=health curriculum-terms parent-scope ai-answer-guard`.
- Backend skeleton và AI mock đã được kiểm tra local ở cổng 4000/8000; dữ liệu vẫn là mock, chưa đại diện cho production.
- Graphify chưa lập chỉ mục `WBS.csv`, Prisma schema nháp và JSONL mẫu vì bộ nhận diện hiện tại phân loại chúng là tệp chưa hỗ trợ trực tiếp; các tài liệu Markdown liên quan đã được lập chỉ mục.
- Chưa xác minh Git history hoặc nguồn gốc các thay đổi có sẵn; chỉ ghi lại trạng thái quan sát được.
