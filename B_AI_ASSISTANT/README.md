# B_AI_ASSISTANT — LinguaFlow AI Development Assistant

Trợ lý AI **dành cho nhóm phát triển** (không phải cho học sinh). Nó đọc mã nguồn, giải thích cấu trúc, phân tích lỗi, đề xuất sửa dưới dạng diff và đề xuất test. Mọi thao tác ghi đều phải được con người duyệt.

> Đừng nhầm với **AI Tutor** (trợ lý cho học sinh) nằm ở `C_APPLICATION_SOURCE/ai-service`. Hai hệ được tách biệt theo [ADR-007](../A_PROJECT_MANAGEMENT_DOCUMENTATION/07_Tai_lieu_ky_thuat/architecture/adr/ADR-007_separate-ai-systems.md).

## Quan hệ với Claude Code
Nhóm dùng **Claude Code** làm công cụ lập trình hằng ngày. `B_AI_ASSISTANT` là **sản phẩm nhóm tự xây** — một agent nhỏ chạy local bằng Ollama, chứng minh nhóm hiểu kiến trúc agent an toàn (Policy Engine, Human Approval, Audit Log). Nó là một hạng mục được chấm trong đồ án, không thay thế Claude Code.

## Cấu trúc

| Thư mục | Nội dung |
|---|---|
| [architecture/](architecture/AI-002_AI_DEV_ASSISTANT_ARCHITECTURE.md) | AI-002: kiến trúc, luồng, thành phần |
| [policies/](policies/policy.yaml) | Chính sách: đường dẫn được đọc/ghi, lệnh được chạy, giới hạn |
| [prompts/](prompts/SYSTEM_PROMPT.md) | Prompt hệ thống và prompt theo tác vụ |
| [tools/](tools/TOOLS_SPEC.md) | Đặc tả từng công cụ agent được gọi |
| [audit/](audit/AUDIT_LOG_SPEC.md) | Định dạng nhật ký thao tác + JSON Schema |

Mã nguồn agent (`agent/`) được tạo ở **Tuần 8** theo lộ trình, sau khi tài liệu này được duyệt.

## Cách dùng dự kiến
```bash
lf-dev ask "Module Scoring chấm câu FILL_BLANK như thế nào?"
lf-dev analyze --log logs/error-2026-12-10.txt
lf-dev suggest-tests C_APPLICATION_SOURCE/backend/src/modules/scoring
lf-dev review --diff HEAD~1
```
