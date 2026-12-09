# CLAUDE.md — Hướng dẫn cho Claude Code trong repo LinguaFlow

## Dự án
LinguaFlow: web học tiếng Anh lớp 6 (Global Success). 3 sinh viên, 10 tuần, MVP, ưu tiên miễn phí/local-first. Đọc trước: `README.md`, `A_PROJECT_MANAGEMENT_DOCUMENTATION/README.md`, `A_PROJECT_MANAGEMENT_DOCUMENTATION/07_Tai_lieu_ky_thuat/project/VER-001_VERSION_ARCHITECTURE.md`.

## Quy trình bắt buộc
INSPECT → ANALYZE → PLAN → **chờ người dùng duyệt** → IMPLEMENT (module nhỏ, có test) → VERIFY (chạy test, typecheck) → DOCUMENT (cập nhật README/ADR/CHANGE_LOG).
Không triển khai toàn bộ dự án một lần. Không tuyên bố hoàn thành khi chưa chạy kiểm chứng.

## Phạm vi và phiên bản
- Chỉ làm việc thuộc WBS (`A_PROJECT_MANAGEMENT_DOCUMENTATION/07_Tai_lieu_ky_thuat/project/WBS.csv`) của phiên bản hiện tại. Việc ngoài phạm vi → đề xuất CR, không tự làm.
- Nhánh: `feature/<ScheduleID>-<ten>`; commit theo Conventional Commits; PR liên kết WBS.

## Quy tắc kiến trúc (không vi phạm)
| Quy tắc | Tham chiếu |
|---|---|
| Modular Monolith; module gọi nhau qua `index.ts` | ADR-001 |
| Nội dung học liệu PUBLISHED bất biến; dùng `stable_key` | ADR-002 |
| Chỉ module `scoring` ghi điểm; không nhận `isCorrect` từ client | ADR-003 |
| Gọi LLM qua `LLMProvider`; test dùng `MockProvider` | ADR-004 |
| Không gửi đáp án vào ngữ cảnh AI khi attempt chưa nộp | ADR-005 |
| AI Tutor (`C_APPLICATION_SOURCE/ai-service`) ≠ AI Dev Assistant (`B_AI_ASSISTANT`) | ADR-007 |
| Kiểm tra quyền + phạm vi ở service (chống IDOR) | SEC-001 |

## Không được
- Đọc/in nội dung `.env*`, khóa, secret; commit secret.
- Xóa file, `git push --force`, `git reset --hard`, sửa migration đã merge.
- Dùng dữ liệu học sinh thật; sao chép nội dung SGK.
- Đổi công nghệ cốt lõi hoặc dùng bản beta/rc mà không có ADR mới.

## Lệnh thường dùng (khi mã nguồn đã có)
`npm run dev|test|lint|typecheck` (frontend, backend) · `pytest` (ai-service) · `npx prisma migrate dev`

## Giao tiếp
Tiếng Việt, có cấu trúc, giải thích lý do và cách kiểm thử. Sau mỗi module: đã làm gì, file nào, cách chạy, kết quả test, lỗi còn lại, việc tiếp theo.
