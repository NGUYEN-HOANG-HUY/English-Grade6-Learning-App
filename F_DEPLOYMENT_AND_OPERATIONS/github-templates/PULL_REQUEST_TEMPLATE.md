<!-- Sao chép file này vào .github/PULL_REQUEST_TEMPLATE.md (thư mục .github hiện bị .gitignore — xem README F) -->
## WBS / Phiên bản
- ScheduleID: <!-- vd. U -->
- Phiên bản đích: <!-- vd. v0.7.0 -->
- Issue: #

## Thay đổi

## Cách kiểm thử
- [ ] Test tự động: <!-- lệnh + kết quả -->
- [ ] Kiểm tra thủ công:

## Kiểm tra kiến trúc
- [ ] Không nhận `isCorrect`/`score` từ client (ADR-003)
- [ ] Endpoint mới có `authorize()` và kiểm tra phạm vi (SEC-001)
- [ ] Không sửa nội dung PUBLISHED (ADR-002)
- [ ] Không gửi đáp án vào ngữ cảnh AI khi chưa nộp (ADR-005)
- [ ] Không commit secret
