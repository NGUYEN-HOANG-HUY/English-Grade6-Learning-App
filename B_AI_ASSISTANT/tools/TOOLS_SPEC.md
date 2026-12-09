# Tools Specification — AI Development Assistant

Mỗi công cụ: tên, tham số, quyết định mặc định của Policy Engine, giới hạn.

## Hợp đồng an toàn bắt buộc khi triển khai

- Parse đầu ra model bằng JSON Schema/validator tường minh; từ chối trường lạ, tham số thiếu/sai kiểu,
  nhiều tool call trong một lượt, JSON lỗi hoặc tên tool không đăng ký. Không thực thi văn bản tự do.
- `rationale` là giải thích ngắn hướng tới người dùng, không phải chain-of-thought. Không lưu suy luận
  ẩn vào audit log.
- Mọi path phải được chuẩn hóa thành canonical path rồi xác nhận vẫn nằm trong workspace sau khi xử
  lý `..`, symlink/junction, separator và Unicode. Áp dụng deny trước allow; lỗi parser/policy => deny.
- `run_command` nhận `argv` dạng mảng và `cwd` trong workspace; không nhận shell string, không shell,
  không truyền biến môi trường tùy ý. Chuẩn hóa executable/args rồi khớp toàn bộ với allowlist hiện có
  (không chỉ khớp prefix). Timeout, giới hạn output, môi trường con tối thiểu và hủy tiến trình con
  là trách nhiệm của runtime.
- Redact secrets trước khi dữ liệu tới model và trước khi ghi audit/log; không ghi nội dung học sinh.
- Chỉ `apply_patch` được ghi. Hiển thị lại chính xác patch đã kiểm tra; mỗi patch cần duyệt riêng.
  Nếu patch đổi sau khi duyệt, yêu cầu duyệt lại. Không dùng quyền duyệt cũ cho đường dẫn khác.
- Policy Engine là ranh giới bảo mật; system prompt chỉ là hướng dẫn, không thay thế kiểm soát runtime.

| Công cụ | Tham số | Policy mặc định | Giới hạn / ghi chú |
|---|---|---|---|
| `list_dir` | `path` | allow nếu trong `read.allow` | Không liệt kê thư mục bị deny |
| `read_file` | `path`, `start_line?`, `end_line?` | allow nếu trong `read.allow` và không trong `read.deny` | ≤ 400 dòng/lần, cộng dồn ≤ 200 KB/tác vụ; nội dung qua bộ lọc secret |
| `search_code` | `query`, `glob?` | allow | Dùng chỉ mục FTS5; ≤ 30 kết quả, mỗi kết quả ±3 dòng ngữ cảnh |
| `find_symbol` | `name` | allow | Tìm định nghĩa hàm/class/route từ chỉ mục |
| `git_diff` | `ref?` | allow | Chỉ đọc |
| `run_command` | `argv: string[]`, `cwd?` | ask; chỉ cho phép nếu executable + toàn bộ args khớp allowlist | Không shell; `cwd` trong workspace; 30 s; output cắt 8 KB |
| `propose_patch` | `diff` | allow (chỉ tạo đề xuất) | Kiểm tra diff áp được (`git apply --check`), ≤ 5 file |
| `apply_patch` | `patch_id` | **ask** (Human Approval) | Chỉ ở chế độ `apply`; file đích phải trong `write.allow` |

## Định dạng gọi công cụ (từ LLM)
```json
{"rationale": "Tìm định nghĩa hàm chấm dạng điền khuyết.", "tool": "find_symbol", "args": {"name": "scoreFillBlank"}}
```

Đầu ra cuối cùng dùng `{"rationale":"...","final":{"summary":"...","verified":[],"proposed":[],"risks":[]}}`.
Không yêu cầu hoặc trả về chain-of-thought.

## Định dạng kết quả trả về cho LLM
```json
{"tool": "find_symbol", "ok": true,
 "result": [{"path": "C_APPLICATION_SOURCE/backend/src/modules/scoring/scoring.service.ts", "line": 42}]}
```
Nếu bị chặn:
```json
{"tool": "read_file", "ok": false, "error": "POLICY_DENY", "reason": "path matches **/.env"}
```

## Thêm công cụ mới
1. Viết hàm trong `agent/tools/`, khai báo schema tham số.
2. Thêm luật vào `policy.yaml` (mặc định deny nếu quên).
3. Xác định ranh giới path/dữ liệu, quyền tối thiểu, timeout và cách redaction.
4. Viết test với `MockProvider` cho input sai, prompt injection, policy deny và lỗi runtime.
5. Cập nhật bảng này và audit schema. Không coi tool mới là an toàn chỉ vì prompt yêu cầu dùng đúng.
