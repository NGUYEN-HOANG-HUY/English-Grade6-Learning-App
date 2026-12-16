# CONTRIBUTING — Quy trình đóng góp

## Nhánh (VER-001 §4.1)
| Nhánh | Mục đích |
|---|---|
| `main` | Chỉ bản đã phát hành; mỗi merge có tag `vX.Y.Z` |
| `develop` | Tích hợp hằng ngày; CI phải xanh |
| `feature/<ScheduleID>-<ten>` | Một Work Package trong WBS, vd. `feature/U-scoring` |
| `release/X.Y.Z` | Chuẩn bị phát hành, chỉ sửa lỗi |
| `hotfix/X.Y.Z` | Sửa lỗi gấp trên bản đã phát hành |
| `docs/<ten>` | Chỉ sửa tài liệu (thư mục A) |

## Commit (Conventional Commits)
```
feat(scoring): chấm câu FILL_BLANK có chuẩn hóa khoảng trắng [WBS U]
fix(auth): thu hồi refresh token khi đăng xuất [WBS L]
docs(ver-001): thêm quy tắc expand-contract
test(curriculum): TC-VER-03 lịch sử không đổi khi đổi phiên bản
```

## Pull Request
- ≤ 400 dòng thay đổi (trừ file sinh tự động); 1 người duyệt; CI xanh.
- Mô tả: WBS/ScheduleID, Issue, cách kiểm thử, ảnh chụp (nếu có UI), ADR liên quan.
- Thay đổi `C_APPLICATION_SOURCE/shared/` hoặc API: cần người FE **và** BE duyệt.
- Mã do AI (Claude Code hoặc `lf-dev`) đề xuất: người mở PR phải hiểu và giải thích được.

## Definition of Done (một Work Package)
- [ ] Đạt AcceptanceCriteria trong WBS.csv
- [ ] Có test; test cũ vẫn pass
- [ ] Không lỗi lint/typecheck
- [ ] Tài liệu liên quan cập nhật
- [ ] Đã demo trong sprint review (nếu là tính năng)
