# LinguaFlow · Đối chiếu bản chạy nội bộ ngày 07/12/2026

**Có thể trình diễn luồng tự học. Chưa đủ bằng chứng nghiệm thu toàn bộ MVP.**
Mã F01–F07 và C1–C6 lấy từ [BT02, mục 4.1.2 và 4.1.5](../TaiLieuThanhVienTrongNhom/docs/BT02_ScopeBaseline_English6.docx).
Các mã công việc dưới đây theo [WBS của nhóm](../TaiLieuThanhVienTrongNhom/docs/BT02_WBS_English6.csv).

| Phạm vi | Bằng chứng hiện có | Phần cần hoàn thiện hoặc xác minh |
|---|---|---|
| F01 · 1.3.1 · Đã có luồng cơ bản | [Đăng nhập, phiên, khóa tài khoản, sửa tên và đổi mật khẩu của chính mình](auth.mjs), kiểm tra quyền theo tài khoản mẫu. Chrome xác nhận đổi mật khẩu, thu hồi phiên và đăng nhập lại | Hồ sơ mở rộng, phục hồi mật khẩu và tương thích các thiết bị mục tiêu |
| F02 · 1.3.2 · Một phần | [12 Unit, 4 Review](learning.mjs), giọng đọc trình duyệt và [tra từ Anh–Việt](glossary.mjs) từ bài học, tìm không dấu | Đối soát hội thoại, hình ảnh, audio có nguồn và độ phủ từ vựng theo ma trận bài học |
| F03 · 1.3.3 · Một phần | 48 câu kiểm tra, 34 câu luyện thêm và [10 dạng bài mẫu](exercises.mjs) gồm nhập từ, đúng/sai, nối, sắp xếp, phân nhóm, gắn nhãn, đánh dấu, ô chữ và sửa lỗi. Unit 1 và 2 mỗi bài có 20 câu cơ bản | Các dạng mới dùng nhập văn bản hoặc số. Chưa có kéo thả, lưới ô chữ hoặc đối soát đầy đủ số hoạt động theo SRS |
| F04 · 1.3.4 · Một phần | Nghe thường/chậm, đọc hiểu, luyện nói theo mẫu, nhập bài viết vào nhật ký | Đối chiếu mẫu, gợi ý và tiêu chí tự đánh giá theo từng hoạt động. BT02 không yêu cầu tự chấm bài mở |
| F05 · 1.3.5 · Một phần | [Giao diện](public/app.js) và [API nhật ký](school.mjs) lưu Communication, Project và Now I Can theo học sinh và chương. Kiểm thử mở lại SQLite, giới hạn lớp giáo viên và 20 lần lưu đồng thời đã đạt | Kiểm chứng kịch bản đóng vai, cặp/nhóm và trò chơi trên từng bài |
| F06 · 1.3.6 · Đã có luồng cơ bản | [Chấm trên máy chủ](learning.mjs), phản hồi, lịch sử bài chính và luyện thêm riêng, tiến độ và mở chương. Lịch sử luyện tồn tại sau mở lại SQLite, giáo viên chỉ xem lớp phụ trách | Cần đối chiếu quy tắc chấm với tiêu chí SRS cho toàn bộ ngân hàng |
| F07 · 1.3.7 · Một phần | [Nhập học liệu](content.mjs) kiểm tra schema, báo dòng lỗi và bảo vệ bản phát hành. Giao diện/API nhập, phát hành đã qua Chrome E2E | Cần nhóm duyệt nguồn và mẫu dữ liệu thực tế |

## Phạm vi mở rộng và nền tảng

BT02 mục 4.1.6 ban đầu loại trừ giáo viên, quản lý lớp, giao bài, tài khoản phụ huynh và AI. Yêu cầu mới bổ sung các chức năng này. Bản nội bộ có phân vai, giao bài, xem tiến độ theo liên kết, quản trị tài khoản và [gợi ý theo bài](server.mjs). Cần đánh giá riêng khả năng truy xuất kiến thức và độ an toàn của AI. Giao diện quản trị không thay thế công cụ nhập liệu F07.

Ứng dụng dùng SQLite và cookie phiên do máy chủ kiểm soát. PostgreSQL/Prisma và JWT theo kiến trúc đích chưa được triển khai ở bản này. Chưa có bằng chứng môi trường staging và diễn tập migration (1.2.3.3, 1.3.8).

## Bằng chứng kiểm thử và điều kiện nghiệm thu

Ngày 07/12/2026, lệnh `npm --prefix app test` đạt 10/10 kiểm thử, gồm tài khoản,
học liệu, API, nhập và phát hành nội dung, lưu trữ, phân quyền và đo tải đọc.
Sau khi bổ sung kiểm tra lưu đồng thời, `node --test app/load.test.mjs` đạt 1/1.
Đợt đo này có 20 phiên học sinh riêng biệt, GET `/api/state` p95 188,6 ms,
tối đa 189,3 ms. Cả 20 lần lưu nhật ký đồng thời đều được đọc lại đúng nội dung
của từng tài khoản. Đo cục bộ một đợt, không tính đăng nhập, không đo tải trang
trình duyệt hay độ bền dưới tải kéo dài.

[README](../README.md) và `browser.e2e.mjs` ghi nhận luồng Chrome rộng 390 px.
Lần chạy ngày 07/12/2026 sau tích hợp nhập/phát hành đạt, gồm nhập biểu mẫu, JSON
lỗi/hợp lệ, xem nháp, phát hành và học sinh đọc học liệu được hiển thị an toàn.
Luồng bốn vai trò, nhật ký qua tải lại trang, nhập từ, nộp bài và mở chương vẫn đạt.
Không suy diễn kết quả API thành bằng chứng UAT của người dùng thật.

Lần chạy trước khi thêm tra từ ngày 07/12/2026 đạt 10/10 kiểm thử tự động. Đợt tải cục bộ
cùng lần chạy có p95 GET 126,8 ms, tối đa 127,4 ms và 20 bài ghi nhật ký giữ đúng
tài khoản.

Sau khi bổ sung tra từ Anh–Việt và lưu lịch sử luyện thêm, lần chạy mới nhất
đạt 11/11. GET p95 của 20 phiên là 745,9 ms, tối đa 748,4 ms trong đợt đo cục bộ.
Chrome E2E rộng 390 px đạt tìm từ không dấu, ba kết quả luyện qua tải lại,
giáo viên thấy lịch sử lớp mình, phụ huynh/admin không thấy lịch sử đó,
cùng các luồng cũ. Lịch sử luyện giữ nguyên qua mở lại SQLite.
Hai tác nhân hỗ trợ báo hết hạn mức trong lần này; phần sửa và kiểm thử được thực hiện trực tiếp.

Rà soát mã thấy đối tượng phiên chỉ trả `id/role/name`, cookie được đánh dấu
HttpOnly và SameSite=Strict, các thao tác ghi bắt buộc POST JSON và có kiểm tra
quyền tại service. Chưa phát hiện lỗi vượt quyền nghiêm trọng trong phạm vi đã đọc.
Đây không phải kết luận kiểm toán bảo mật toàn hệ thống. Mật khẩu demo rõ trong tệp
cục bộ, các tài khoản/liên kết mẫu và HTTP chỉ phù hợp cho demo trên máy này.

- **C1 · 1.5.1** Cần ma trận hoạt động SGK → chức năng → kiểm thử và đối soát nguồn. Đủ 16 mục danh mục chưa chứng minh đủ hoạt động.
- **C2–C3** Cần lịch duyệt, số giờ thực tế và đối chiếu chi phí với kế hoạch.
- **C4 · 1.4.2** Đã có bằng chứng cục bộ về 20 phiên đọc và ghi nhật ký không mất bài. Cần thêm đo tải trang p95 ≤ 3 giây, phạm vi lỗi nghiêm trọng và đối soát tất cả quy tắc chấm.
- **C5–C6 · 1.4.3** Cần biên bản UAT với ≥ 90% kịch bản bắt buộc đạt, không còn lỗi chặn và ≥ 90% người thử hoàn thành luồng học–làm bài–xem kết quả trong 5 phút.

**Chưa xác nhận hoàn thành 90%.** Cần chốt danh sách kịch bản Must và mẫu số,
ghi kết quả từng kịch bản, rồi tổ chức thử nghiệm với người dùng. Số lượng chức
năng hoặc số bài kiểm thử tự động không thay thế hai điều kiện C5–C6.

## Bổ sung phối hợp kho cha và kho nhóm

Ngày 07/12/2026, bản nhóm đạt 12/12 test sau thêm sửa tên/đổi mật khẩu.
Chrome E2E đạt đổi mật khẩu rồi đăng nhập lại, cùng các luồng trước.
Đợt tải GET 20 phiên có p95 380,1 ms, tối đa 381,6 ms.

Skeleton cha đã xử lý URL lỗi, giới hạn Host/Origin loopback và trả health 503
khi kho tiến độ không khả dụng. Smoke test độc lập đạt, gồm từ chối URL mã hóa sai
và chặn Origin khác khi yêu cầu reset demo. Codex CLI rà soát đã chỉ ra rủi ro
URL/Host trong mã trước sửa. Skeleton vẫn dùng header demo, chưa có xác thực thật.

Người dùng đã chọn một ứng dụng chung. Kho cha và kho nhóm cùng chạy app bằng
npm start, cùng URL 4100 và SQLite. Skeleton JSON chỉ còn là bản tham khảo legacy.
Không tự di chuyển JSON vào SQLite và không phát triển chức năng thành hai bản sao.

CR-001 (2026-12-09): tab Nghe/Nói/Đọc/Viết, ghi âm trên trình duyệt, video hệ thống và theo lớp. `npm test` 15/15; Chrome E2E rộng 390 px đạt thêm luồng GV thêm video và HS xem ở tab Nói.
