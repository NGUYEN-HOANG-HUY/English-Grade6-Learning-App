# ADR LOCAL 001 — Bản chạy nội bộ của nhóm

Ngày 07/12/2026. Trạng thái áp dụng cho bản local theo yêu cầu xây dựng tự động.

Kho nhóm ban đầu chứa tài liệu. Bản skeleton tại thư mục cha dùng dữ liệu mẫu
trong JSON và chưa có xác thực thật. Yêu cầu mới cần chạy được luồng đăng nhập,
học bài, nộp bài, lưu kết quả và phân quyền ngay trên máy.

Ứng dụng trong app dùng Node HTTP, JavaScript và SQLite nhúng để kiểm chứng luồng.
Cookie giữ mã phiên ngẫu nhiên, cơ sở dữ liệu lưu băm phiên và mật khẩu dẫn xuất
bằng scrypt. Bản local chỉ lắng nghe 127.0.0.1. Các module tách tài khoản, lớp,
chấm bài và học liệu. Dữ liệu và mật khẩu mẫu nằm trong thư mục bị loại khỏi Git.

Đây là quyết định tạm cho môi trường nội bộ. Kiến trúc đích Express/TypeScript,
PostgreSQL/Prisma, JWT/refresh và giao tiếp module qua index.ts vẫn còn việc chuyển đổi.
node:sqlite trong Node 22 đang được đánh dấu experimental. Không dùng bản này làm
bản triển khai production hoặc kết luận đạt tiêu chuẩn kiến trúc đích.

Điều kiện mở chương hiện là đúng toàn bộ ba câu kiểm tra. Mỗi học kỳ mở độc lập.
Các dạng bài luyện thêm không thay đổi tiến độ. Giáo viên cần xác nhận ngưỡng này
trước khi sử dụng để đánh giá học sinh thực.

Học liệu tự biên soạn, có nguồn khai báo khi nhập. Phát hành tạo phiên bản bất biến.
Phiên bản học liệu bổ sung chưa đóng băng cùng từng attempt, vì các câu chấm chính
vẫn nằm trong module learning. Cần thiết kế snapshot/version reference khi đưa ngân
hàng câu hỏi vào cơ sở dữ liệu.

Kiểm chứng bằng test tài khoản, quyền truy cập, dữ liệu sau mở lại, nhập học liệu,
20 phiên cục bộ và Chrome. Thử nghiệm người dùng, rà soát chuyên môn, kiểm tra audio
và nghiệm thu 90% yêu cầu Must phải có bằng chứng riêng.

## Một ứng dụng chung cho kho cha và kho nhóm

Ngày 07/12/2026, người dùng chọn phương án dùng chung một ứng dụng.
Mã chuẩn nằm tại app trong kho nhóm. Package ở kho cha và kho nhóm chỉ cung cấp
lệnh chuyển tiếp. Start/dev của Backend cha cũng gọi đúng server này.
URL chung là 127.0.0.1:4100. Đường dẫn SQLite tính theo vị trí server.mjs,
không phụ thuộc thư mục gọi lệnh. Không nhân bản mã và không thay đổi tài khoản.

Skeleton JSON cũ chỉ mở qua lệnh legacy để tham khảo. Không tự nhập dữ liệu đó
vì mã chương, điều kiện hoàn thành và danh tính demo khác bản SQLite.
Việc thống nhất entry point không đổi kiến trúc đích hoặc khẳng định hoàn thành MVP.
