# Audit Log Specification — AI Development Assistant

## Mục đích
Trả lời được: *ai* đã yêu cầu *gì*, agent đã gọi *công cụ nào*, policy *quyết định ra sao*, người dùng *duyệt hay từ chối*, và có file nào bị thay đổi.

## Định dạng
- File JSON Lines theo ngày: `B_AI_ASSISTANT/audit/logs/2026-12-10.jsonl` (thư mục `logs/` nằm trong `.gitignore`).
- Mỗi dòng là một sự kiện, tuân theo [audit-event.schema.json](audit-event.schema.json).
- **Chuỗi băm:** `hash = SHA-256(prev_hash + JSON của sự kiện không gồm trường hash)` → sửa một dòng cũ sẽ làm gãy chuỗi, lệnh `lf-dev audit verify` phát hiện được.

## Ví dụ
```json
{"ts":"2026-12-10T08:15:02Z","session":"a1b2","actor":"huy","event":"tool_call","tool":"read_file","args":{"path":".env"},"decision":"deny","reason":"path matches **/.env","prev_hash":"9f…","hash":"4c…"}
{"ts":"2026-12-10T08:15:40Z","session":"a1b2","actor":"huy","event":"approval","tool":"apply_patch","args":{"patch_id":"p3","files":["C_APPLICATION_SOURCE/backend/src/modules/scoring/scoring.service.ts"]},"decision":"approved","prev_hash":"4c…","hash":"d0…"}
```

## Không ghi vào log
Nội dung file đầy đủ, giá trị secret (đã bị thay bằng `***`), dữ liệu học sinh.

## Lưu giữ
Giữ log trong suốt đồ án; trích một đoạn làm minh chứng trong báo cáo cuối kỳ.
