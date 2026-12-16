# LinguaFlow — Hướng dẫn sử dụng và phát triển

> Chép từ kho nhóm `Nhom2_QLDACNTT/README.md` ngày 2026-12-09; đường dẫn đã đổi theo vị trí `C_APPLICATION_SOURCE/app`.

Kho làm việc của Nhóm 2 cho hệ thống hỗ trợ học tiếng Anh lớp 6, định hướng Global Success.
Tài liệu này hướng dẫn **ứng dụng chạy được tại C_APPLICATION_SOURCE/app**.
Cập nhật ngày 07/12/2026, đối chiếu với mã nguồn hiện có.

Kho cha và kho nhóm đã thống nhất **một ứng dụng chung** tại app.
Có thể chạy `npm start` từ một trong hai thư mục; chỉ mở một tiến trình.
Cùng URL 4100, tài khoản, bài làm và database; không tạo bản sao mã nguồn.

**Địa chỉ ứng dụng là http://127.0.0.1:4100/**. Bản này có đăng nhập bốn vai trò,
SQLite, bài học theo hai học kỳ, chấm bài, lưu tiến độ, sổ học tập và nhập/phát hành học liệu.
Chưa đủ bằng chứng nghiệm thu toàn bộ MVP hoặc công bố hoàn thành 90%.
Xem [bảng đối chiếu yêu cầu và kiểm thử](STATUS.md).

## Mục lục

1. [Chuẩn bị và chạy nhanh](#1-chuẩn-bị-và-chạy-nhanh)
2. [Tài khoản và phiên đăng nhập](#2-tài-khoản-và-phiên-đăng-nhập)
3. [Hướng dẫn theo vai trò](#3-hướng-dẫn-theo-vai-trò)
4. [Hai học kỳ và mở khóa chương](#4-hai-học-kỳ-và-mở-khóa-chương)
5. [Nhập và phát hành học liệu](#5-nhập-và-phát-hành-học-liệu)
6. [Dịch vụ gợi ý AI tùy chọn](#6-dịch-vụ-gợi-ý-ai-tùy-chọn)
7. [Kiểm thử](#7-kiểm-thử)
8. [Dữ liệu và sao lưu](#8-dữ-liệu-và-sao-lưu)
9. [Xử lý lỗi thường gặp](#9-xử-lý-lỗi-thường-gặp)
10. [Cấu trúc, API và Graphify](#10-cấu-trúc-api-và-graphify)
11. [Giới hạn và quy tắc làm việc](#11-giới-hạn-và-quy-tắc-làm-việc)

## 1. Chuẩn bị và chạy nhanh

### Yêu cầu

| Thành phần | Khi nào cần |
|---|---|
| Windows và PowerShell | Môi trường dùng trong các ví dụ dưới đây |
| Node.js 22.23.5 | Phiên bản đã kiểm thử; package khai báo tối thiểu 22.13.0 |
| npm đi kèm Node | Chạy các lệnh start/test |
| Trình duyệt | Dùng ứng dụng; Chrome đã được kiểm thử tự động |
| Python và FastAPI/Uvicorn | Chỉ cần khi chạy dịch vụ gợi ý riêng |
| Playwright và Chrome | Chỉ cần khi chạy kiểm thử trình duyệt |

Ứng dụng chính dùng module tích hợp của Node. **Không cần npm install, Docker hoặc PostgreSQL
để chạy bản local này.** Node 22 có thể hiện ExperimentalWarning cho node:sqlite.
Đây là cảnh báo API SQLite còn thử nghiệm, không phải thông báo mất dữ liệu.

### Khởi động

Mở PowerShell, chạy lần lượt các lệnh sau.

~~~powershell
Set-Location 'D:\English-Grade6-Learning-App\C_APPLICATION_SOURCE\app'
node --version
npm.cmd start
~~~

Giữ cửa sổ này mở. Khi thấy thông báo LinguaFlow, mở
[http://127.0.0.1:4100/](http://127.0.0.1:4100/).

Lệnh tương đương khi không dùng npm là `node server.mjs`.
Chỉ chạy một trong hai lệnh khởi động. Máy chủ tạo bảng và tài khoản mẫu còn thiếu
khi khởi động, dữ liệu nằm ở `app/data`.

Trong PowerShell khác, có thể đọc trạng thái máy chủ bằng lệnh sau.

~~~powershell
Invoke-RestMethod 'http://127.0.0.1:4100/api/health'
~~~

Kết quả mong đợi có `ok = True`. Kiểm tra này xác nhận kết nối SQLite,
không kiểm tra dịch vụ AI.

### Dừng và mở lại

Nhấn **Ctrl+C** trong terminal chạy máy chủ. Khi cần mở lại, dùng cùng lệnh khởi động.
Tiến độ, bài làm và học liệu đã lưu được đọc từ SQLite.

Ứng dụng chỉ lắng nghe trên máy đang chạy. Dùng đúng địa chỉ **127.0.0.1**.
Tên localhost hoặc địa chỉ IP mạng LAN hiện không được máy chủ chấp nhận.
Cổng 4100 đang cố định trong mã.

Skeleton tham khảo ở cổng **4000** chỉ chạy qua lệnh legacy tại kho cha.
Lệnh start/dev mặc định ở Backend cha cũng mở ứng dụng chung 4100.
Tiến độ JSON cũ được giữ nguyên, chưa tự di chuyển vào SQLite.

## 2. Tài khoản và phiên đăng nhập

Lần chạy đầu, hệ thống tạo bốn tài khoản mẫu với mật khẩu ngẫu nhiên.
Mở [app/data/demo-accounts.txt](data/demo-accounts.txt) bằng trình soạn thảo trên máy.
Tệp chỉ xuất hiện sau khi máy chủ đã tạo tài khoản.

| Tên đăng nhập | Vai trò | Tài khoản mẫu |
|---|---|---|
| student | Học sinh | Minh, lớp 6A |
| teacher | Giáo viên | Cô Lan, phụ trách lớp 6A |
| parent | Phụ huynh | Liên kết mẫu với Minh |
| admin | Quản trị viên | Quản lý trạng thái tài khoản, liên kết và học liệu |

Chọn tài khoản trên màn hình, nhập mật khẩu tương ứng rồi bấm **Đăng nhập**.
Không có mật khẩu mặc định dùng chung. Không đưa tệp mật khẩu lên Git hoặc gửi kèm báo cáo.

- Phiên kéo dài 15 phút kể từ lúc đăng nhập.
- Đăng nhập lại cùng tài khoản làm mất hiệu lực phiên trước đó.
- Sau 5 lần nhập sai, tài khoản bị khóa tạm thời 15 phút.
- Admin có thể khóa tài khoản. Mở khóa không khôi phục phiên cũ.
- Đăng xuất trước khi đổi vai trò trong cùng trình duyệt.
- Muốn so sánh đồng thời học sinh và phụ huynh, dùng hai hồ sơ hoặc cửa sổ riêng tư.
  Hai tab cùng hồ sơ dùng chung cookie.

Nút **Tài khoản** mở biểu mẫu tên hiển thị (1–80 ký tự) và đổi mật khẩu.
Để trống mật khẩu nếu chỉ đổi tên. Muốn đổi mật khẩu phải nhập đúng mật khẩu hiện tại,
mật khẩu mới từ 12–128 ký tự và khác mật khẩu cũ. Sau khi lưu, đăng nhập bằng mật khẩu mới.
Tệp demo-accounts.txt chỉ giữ mật khẩu sinh ban đầu, không được cập nhật.
Ứng dụng chưa có đăng ký hoặc quên mật khẩu.
Nếu mất tệp mật khẩu, bảo toàn cơ sở dữ liệu và nhờ người phụ trách xử lý phục hồi,
không xóa dữ liệu để tạo lại tài khoản.

## 3. Hướng dẫn theo vai trò

### Học sinh

1. Chọn **Học kỳ 1 · Tập 1** hoặc **Học kỳ 2 · Tập 2**.
2. Bấm **Học tiếp** hoặc thẻ chương đang mở. Chương đã xong vẫn có thể ôn lại.
3. Đọc từ vựng và ngữ pháp. Bấm **Nghe đoạn văn** hoặc **Nghe chậm**,
   sau đó đọc thành tiếng theo mẫu. Giọng đọc phụ thuộc giọng tiếng Anh của trình duyệt/hệ điều hành.
4. Điền sổ học tập gồm bài viết, đoạn hội thoại Communication, Project và ô tự đánh giá Now I Can.
   Bấm nút lưu trước khi chuyển trang. Mỗi phần văn bản tối đa 4.000 ký tự.
5. Làm bài kiểm tra ba câu. Chọn đáp án, bấm **Câu tiếp theo**, dùng **Câu trước** nếu cần,
   rồi bấm **Nộp bài** ở câu cuối.
6. Xem điểm và giải thích. Đúng 3/3 sẽ hoàn thành chương và mở mục tiếp theo trong học kỳ.
   Nếu chưa đạt, ôn lại và làm lại.
7. Trở về trang chính. Mục **Tiến độ của em** có 4 ô số liệu, bản đồ 16 chương
   (Đã xong / Đang làm / Chưa học), điểm 10 lượt kiểm tra gần nhất và số câu luyện thêm
   đúng/sai trong 7 ngày qua (theo ngày UTC). Lịch sử chi tiết nằm trong mục **Lịch sử làm bài**, bấm để mở.

Bài kiểm tra chỉ được lưu khi nộp. Sổ học tập chỉ lưu khi bấm lưu.
Lựa chọn đang làm dở và phần văn bản chưa lưu có thể mất khi tải lại trang.
Giao diện hiển thị tối đa 50 lần nộp gần nhất; các lần nộp cũ vẫn nằm trong cơ sở dữ liệu.

Có 48 câu kiểm tra chính và 34 câu luyện thêm cho Unit 1–2.
Mỗi Unit 1 và Unit 2 có 20 câu cơ bản, gồm 3 câu kiểm tra và 17 câu luyện.
Ngoài ra, Unit 1 có 10 dạng luyện mẫu.

Các dạng nối, sắp xếp, phân nhóm và ô chữ dùng ô nhập văn bản theo hướng dẫn.
Ví dụ định dạng số là `1|3`, định dạng từ là `word1|word2`.
Số trong bài luyện dạng này bắt đầu từ 1. Bài luyện thêm được chấm và phản hồi ngay,
lưu kết quả đúng/sai theo tài khoản và không mở khóa chương. Học sinh và giáo viên
phụ trách lớp xem được 50 lần luyện gần nhất. Phụ huynh không nhận lịch sử chi tiết này.

Trên trang chính, mục **Tra cứu từ vựng** hỗ trợ từ tiếng Anh hoặc nghĩa tiếng Việt,
có thể nhập không dấu như `dong phuc`. Kết quả kèm bài học liên quan, lấy từ vốn từ
đã biên soạn trong ứng dụng, không phải từ điển toàn bộ tiếng Anh.

### Giáo viên

1. Đăng nhập teacher, mở bảng lớp.
2. Chọn chương trong phần giao bài và bấm **Giao bài**.
3. Học sinh trong lớp thấy nhãn **Được giao** trên thẻ chương.
4. Mục **Tiến độ cả lớp** ở đầu trang: sĩ số, trung bình chương xong, số em xong hết bài đã giao,
   số em đang làm dở; bản đồ nhiệt học sinh × chương (Đạt / điểm lượt gần nhất / chưa làm,
   chương đã giao có gạch dưới) và số học sinh hoàn thành từng chương.
   Lịch sử điểm và sổ học tập của từng em nằm trong thẻ tên em, bấm để mở.
5. Bấm **Cập nhật tiến độ** khi muốn lấy dữ liệu mới.

Giao bài không bỏ qua điều kiện mở khóa chương. Bản hiện tại có lớp mẫu 6A,
chưa có giao diện tạo nhiều lớp, thêm học sinh hoặc chuyển lớp.

### Phụ huynh

1. Đăng nhập parent.
2. Xem vòng tròn % hoàn thành trên 16 chương, thanh tiến độ Tập 1 / Tập 2 và bản đồ chương đã xong.
3. Bấm **Cập nhật tiến độ** sau khi học sinh nộp bài.

Phụ huynh chỉ có quyền đọc tiến độ khi liên kết đang hoạt động.
Không hiển thị đáp án chi tiết, bài viết hay hội thoại AI.
Liên kết ban đầu là dữ liệu giả để demo, không phải bằng chứng nhà trường xác minh thật.

### Quản trị viên

- Mục **Tổng quan**: tổng tài khoản, đang hoạt động, đã khóa, trạng thái liên kết; số tài khoản
  đang hoạt động theo vai trò và số hoạt động mỗi ngày trong 7 ngày (tính trên 50 dòng nhật ký gần nhất).
- Khóa hoặc mở khóa tài khoản mẫu. Không tự khóa chính tài khoản đang đăng nhập.
- Xác minh hoặc thu hồi liên kết mẫu parent–student.
- Xem nhật ký đăng nhập và thao tác quản trị.
- Nhập học liệu, xem bản nháp và phát hành theo hướng dẫn ở mục 5.

Để demo thu hồi quyền, thu hồi liên kết rồi cập nhật trang phụ huynh.
Danh sách học sinh liên kết phải rỗng. Xác minh lại rồi cập nhật sẽ khôi phục quyền đọc.
Admin không có giao diện đọc sổ học tập cá nhân.

## 4. Hai học kỳ và mở khóa chương

Mỗi học kỳ có 6 Unit và 2 Review. Mã nội bộ đếm cả Review nên không luôn trùng số Unit.

| Học kỳ / Tập | Mã nội bộ unitId | Nội dung theo thứ tự |
|---|---|---|
| Học kỳ 1 / Tập 1 | 1, 2, 3, 4 | Unit 1, Unit 2, Unit 3, Review 1 |
| Học kỳ 1 / Tập 1 | 5, 6, 7, 8 | Unit 4, Unit 5, Unit 6, Review 2 |
| Học kỳ 2 / Tập 2 | 9, 10, 11, 12 | Unit 7, Unit 8, Unit 9, Review 3 |
| Học kỳ 2 / Tập 2 | 13, 14, 15, 16 | Unit 10, Unit 11, Unit 12, Review 4 |

Mỗi học kỳ mở độc lập từ mục đầu tiên. Phải hoàn thành các mục trước theo thứ tự,
bao gồm Review. Đèn và nhãn phân biệt **Đã xong · Ôn lại**, **Đang mở** và **Chưa mở**.
Ngưỡng đúng toàn bộ ba câu đang là quy tắc bản local, cần giáo viên duyệt trước khi đánh giá thực tế.

## 5. Nhập và phát hành học liệu

### Nhập bằng biểu mẫu

Đăng nhập admin, điền mã học liệu, chương, tiêu đề, nội dung và nguồn/người biên soạn.
Nhập thành bản nháp, đọc lại nội dung rồi bấm **Phát hành**.
Học sinh cần tải lại dữ liệu hoặc đăng nhập lại để thấy nội dung mới trong chương tương ứng.

Mã học liệu nên dùng chữ, số, dấu gạch dưới hoặc gạch ngang, ví dụ `unit1_reading_01`.
Đây là stable_key dùng nối các phiên bản của cùng học liệu.
Học liệu nhập là nội dung văn bản bổ sung, chưa phải công cụ nhập câu hỏi có đáp án vào bài kiểm tra chính.

### Nhập từ JSON

Lưu mẫu dưới đây thành tệp UTF-8, ví dụ `unit1-resources.json`, rồi chọn tệp trong giao diện admin.

~~~json
{
  "items": [
    {
      "stable_key": "unit1_reading_01",
      "unitId": 1,
      "title": "My classroom",
      "text": "Our classroom is bright. We read books together after lunch.",
      "source": "Nhóm 2 tự biên soạn — ví dụ hướng dẫn"
    }
  ]
}
~~~

| Quy tắc | Giới hạn hiện tại |
|---|---|
| Gói nhập | Chỉ có trường items, gồm 1–50 dòng |
| Mỗi dòng | Đúng 5 trường như mẫu, không thêm trường |
| stable_key | Tối đa 64 ký tự, bắt đầu bằng chữ/số, không trùng trong cùng lô |
| unitId | Số nguyên 1–16 theo bảng ở mục 4 |
| title | 1–120 ký tự, không chỉ có khoảng trắng |
| text | 1–4.000 ký tự, không chỉ có khoảng trắng |
| source | 1–500 ký tự, không chỉ có khoảng trắng |
| Dung lượng | Toàn bộ tệp và JSON gửi lên tối đa 200.000 byte |

Giới hạn byte khác số ký tự tiếng Việt. Nếu lô quá lớn, chia thành nhiều tệp.
Một dòng lỗi làm cả lô bị từ chối, hệ thống báo dòng cần sửa.
Nội dung được hiển thị như văn bản, không dùng HTML để chèn mã hay định dạng.

Nhập lại cùng stable_key tạo phiên bản mới. Bản đã phát hành không được sửa, xóa hoặc ghi đè.
Học sinh nhận phiên bản đã phát hành có số phiên bản cao nhất.
Các bản nháp chưa phát hành không xuất hiện trong trang học sinh.

## 6. Dịch vụ gợi ý AI tùy chọn

Gợi ý từ nội dung bài học vẫn hoạt động khi dịch vụ Python tắt.
Dịch vụ hiện tại là **mock provider**, chưa có mô hình LLM hoặc RAG hoàn chỉnh.

Nếu cần chạy dịch vụ riêng, mở terminal thứ hai.

~~~powershell
Set-Location 'D:\English-Grade6-Learning-App\C_APPLICATION_SOURCE\ai-service'
python --version
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000
~~~

Nếu đã có .venv hợp lệ, bỏ qua bước tạo môi trường. Cài thư viện cần kết nối mạng.
Có thể kiểm tra bằng `Invoke-RestMethod 'http://127.0.0.1:8000/v1/health'`.

Trong bài học, nhập yêu cầu gợi ý về từ vựng, ngữ pháp hoặc đọc hiểu.
Backend chỉ gửi nhãn chủ đề sang dịch vụ mẫu, không gửi bài làm hoặc đáp án.
AI không có quyền sửa điểm. Luyện nói hiện là nghe và đọc theo, chưa ghi âm hoặc chấm phát âm.

## 7. Kiểm thử

Từ thư mục C_APPLICATION_SOURCE/app, chạy bộ kiểm thử tự động.

~~~powershell
npm.cmd test
~~~

Bộ này kiểm tra tài khoản, quyền truy cập, chấm bài, học liệu bất biến, lưu dữ liệu sau mở lại,
20 phiên đọc và 20 lần lưu nhật ký đồng thời. Không cần mở website hoặc dịch vụ AI trước.
Các test dùng SQLite trong bộ nhớ hoặc tệp tạm riêng, không đặt lại tiến độ ở app/data.

### Kiểm thử Chrome

Cần Chrome và thư viện Playwright. Trên máy đã có Playwright đi kèm CLI, dùng đường dẫn hiện có.

~~~powershell
Set-Location 'D:\English-Grade6-Learning-App\C_APPLICATION_SOURCE\app'
$env:NODE_PATH = "$env:APPDATA\npm\node_modules\@playwright\cli\node_modules"
npm.cmd run test:e2e
~~~

Nếu máy mới chưa có thư viện này, có thể cài phụ thuộc phát triển trong app.

~~~powershell
npm.cmd install --save-dev playwright
npm.cmd run test:e2e
~~~

Lệnh cài sẽ cập nhật package.json và tạo lockfile; nhóm cần kiểm tra các thay đổi phụ thuộc trước khi commit.
Script dùng Chrome đã cài trên máy, không dùng hồ sơ trình duyệt cá nhân.
Nó tự mở máy chủ trên cổng trống và tạo tài khoản tạm.

### Bằng chứng đã có

Lần chạy mới nhất ngày 07/12/2026 đạt **12/12 test tự động**. Chrome ở chiều rộng 390 px đạt luồng bốn vai trò,
hai học kỳ, sổ học tập qua tải lại, câu tiếp theo, chấm bài, mở khóa, nhập và phát hành học liệu.
Đợt đo cục bộ mới nhất có p95 GET 380,1 ms; cả 20 lần ghi nhật ký được đọc lại đúng tài khoản.
Luồng sửa tên, đổi mật khẩu, thu hồi phiên cũ và đăng nhập lại cũng đã đạt trên Chrome.
Tra từ không dấu và lịch sử luyện thêm qua tải lại trang cũng đã được kiểm tra trên Chrome.

Đây là kết quả đã ghi nhận, không phải kết quả chạy lại mỗi lần đọc README.
Đo cục bộ một đợt không chứng minh tải dài hạn hoặc trải nghiệm người dùng thật.
Xem [STATUS](STATUS.md) để biết phần kiểm thử và nghiệm thu còn thiếu.

## 8. Dữ liệu và sao lưu

| Đường dẫn | Nội dung |
|---|---|
| app/data/school.sqlite | Tài khoản, phiên, lớp, liên kết, bài giao, kết quả, sổ học tập, học liệu và audit |
| app/data/demo-accounts.txt | Mật khẩu mẫu được sinh ban đầu |
| app/graphify-out | Đồ thị mã nguồn và báo cáo tự sinh |
| ../C_APPLICATION_SOURCE/backend/data | Dữ liệu của skeleton cũ, không phải bản 4100 |

app/data và app/graphify-out đã được loại khỏi Git trong kho nhóm.
Mật khẩu được dẫn xuất bằng scrypt trong cơ sở dữ liệu; tệp demo vẫn chứa mật khẩu rõ để trình diễn.

Để sao lưu, dừng máy chủ trước, sao chép **toàn bộ thư mục app/data** bằng File Explorer
sang nơi riêng có tên và ngày rõ ràng. Bảo vệ bản sao như tệp mật khẩu.
Khi phục hồi, dừng máy chủ, giữ một bản sao dữ liệu hiện tại rồi mới thay bằng bản sao đã chọn.
Phục hồi sẽ đưa toàn bộ tài khoản và bài làm về thời điểm sao lưu.

Không xóa cơ sở dữ liệu để xử lý lỗi đăng nhập, không sửa trực tiếp bản học liệu đã phát hành.
Chưa có nút reset dữ liệu hoặc trình phục hồi tự động.

## 9. Xử lý lỗi thường gặp

| Hiện tượng | Cách kiểm tra và xử lý |
|---|---|
| Không tìm thấy node/npm | Kiểm tra cài Node, mở terminal mới, chạy node --version |
| npm.ps1 bị chặn bởi PowerShell | Dùng npm.cmd như các lệnh trên |
| Không tìm thấy node:sqlite | Đối chiếu phiên bản Node; bản đã kiểm thử là 22.23.5 |
| ExperimentalWarning về SQLite | Đọc giới hạn local ở mục 11; kiểm tra máy chủ có tiếp tục lắng nghe hay không |
| EADDRINUSE cổng 4100 | Có tiến trình đang dùng cổng; kiểm tra trang hiện tại hoặc dừng đúng terminal LinguaFlow trước khi mở lại |
| Website không kết nối | Giữ terminal máy chủ mở, xem lỗi đầu tiên, dùng đúng 127.0.0.1:4100 |
| 403 khi dùng localhost/IP LAN | Dùng đúng URL 127.0.0.1; máy chủ kiểm tra host và origin |
| Chưa có demo-accounts.txt | Kiểm tra lần khởi động đầu và quyền ghi app/data; không xóa DB đang có |
| Sai mật khẩu hoặc bị khóa | Đối chiếu tệp mật khẩu trên máy; khóa do nhập sai cần chờ 15 phút, khóa quản trị cần admin mở |
| Tự thoát sau khi dùng tab khác | Đăng nhập cùng tài khoản làm phiên cũ hết hiệu lực |
| Chương tiếp theo chưa mở | Cần 3/3 ở bài kiểm tra chính; luyện thêm và giao bài không thay điều kiện này |
| Phụ huynh không thấy học sinh | Kiểm tra liên kết admin, trạng thái tài khoản học sinh rồi cập nhật trang |
| Không nghe tiếng | Kiểm tra âm lượng, giọng đọc tiếng Anh và hỗ trợ speechSynthesis của trình duyệt |
| Nhập JSON bị từ chối | Đối chiếu mẫu, unitId, trường bắt buộc, stable_key trùng và giới hạn byte |
| Học liệu mới chưa xuất hiện | Phải phát hành bản nháp, chọn đúng chương và tải lại dữ liệu |
| Không tìm thấy playwright hoặc Chrome | Chuẩn bị thư viện và Chrome theo mục 7; kiểm tra NODE_PATH trên máy hiện tại |
| EEXIST liên quan demo-accounts.txt | Dừng và đối chiếu cặp DB/tệp tài khoản từ bản sao lưu; không ghi đè hoặc xóa tệp mật khẩu để thử |

## 10. Cấu trúc, API và Graphify

~~~text
C_APPLICATION_SOURCE/
└── app/
    ├── README.md                   Hướng dẫn này
    ├── package.json
    ├── server.mjs                  HTTP, phiên, tích hợp dịch vụ
    ├── auth.mjs                    Tài khoản và cookie phiên
    ├── school.mjs                  Lớp, tiến độ, sổ học tập, quyền truy cập
    ├── learning.mjs                16 mục bài học và chấm câu cơ bản
    ├── exercises.mjs               Các dạng bài luyện bổ sung
    ├── content.mjs                 Nhập, phiên bản và phát hành học liệu
    ├── videos.mjs                  Video hệ thống/lớp theo Unit và kỹ năng (CR-001)
    ├── public/                     HTML, CSS, JavaScript giao diện; charts.js vẽ đồ thị tiến độ (không thư viện)
    ├── *.test.mjs                  Kiểm thử tự động
    ├── browser.e2e.mjs             Kiểm thử Chrome
    ├── STATUS.md                   Đối chiếu phạm vi và bằng chứng
    ├── ADR-LOCAL-001.md             Quyết định kỹ thuật bản local
    ├── data/                       Dữ liệu riêng trên máy, không commit
    └── graphify-out/               Đồ thị tự sinh, không commit
~~~

### API dành cho phát triển

Các thao tác ghi dùng POST, Content-Type application/json, cookie phiên và origin hợp lệ.
Không gửi role hoặc isCorrect từ client để quyết định quyền hay điểm.

| Phương thức | Đường dẫn | Chức năng |
|---|---|---|
| GET | /api/health | Trạng thái SQLite, không cần đăng nhập |
| POST | /api/login | username, password → cookie phiên |
| POST | /api/logout | Thu hồi phiên |
| POST | /api/account | Sửa tên của chính mình, đổi mật khẩu sau kiểm tra mật khẩu hiện tại |
| GET | /api/state | Dữ liệu phù hợp vai trò |
| GET | /api/glossary?q=uniform | Học sinh/giáo viên tra từ, tối đa 100 ký tự tìm kiếm |
| POST | /api/submit | unitId, answers → điểm và trạng thái đạt |
| POST | /api/practice | id, choice → phản hồi luyện thêm |
| POST | /api/exercise | id, answer → phản hồi dạng bài bổ sung |
| POST | /api/journal | unitId, writing, communication, project, nowICan |
| POST | /api/assign | Giáo viên giao unitId cho lớp phụ trách |
| POST | /api/link | Admin đặt active cho liên kết mẫu |
| POST | /api/user | Admin đặt active cho tài khoản id |
| POST | /api/tutor | unitId, message → gợi ý |
| POST | /api/content/import | Admin nhập items |
| POST | /api/content/publish | Admin phát hành id bản nháp |

### Đọc và cập nhật Graphify

Đồ thị tài liệu chung ở [../../graphify-out](../../graphify-out).
Đồ thị mã nguồn riêng ở [app/graphify-out/graph.html](graphify-out/graph.html).
Trên máy này, Graphify cần thư viện đã có tại thư mục .deps của đồ thị chung.

~~~powershell
Set-Location 'D:\English-Grade6-Learning-App\C_APPLICATION_SOURCE\app'
$env:PYTHONPATH = (Resolve-Path '..\..\graphify-out\.deps').Path
$env:PYTHONUTF8 = '1'
graphify query school_school --graph graphify-out/graph.json --budget 600
graphify update .
~~~

Nếu thư mục .deps hoặc Graphify chưa có trên máy mới, cần chuẩn bị công cụ trước.
Chỉ chạy update trên thư mục app. Không quét toàn bộ kho nhóm, dữ liệu cá nhân,
tài liệu nhị phân hoặc cấu hình bí mật. Đồ thị giúp tìm mã, cần mở mã gốc để xác nhận.

## 11. Giới hạn và quy tắc làm việc

Đây là ứng dụng chạy nội bộ với dữ liệu giả, một lớp và bốn tài khoản mẫu.
SQLite nhúng, HTTP trên loopback và cookie phiên phục vụ bản local.
PostgreSQL/Prisma, Express/TypeScript, JWT/refresh theo kiến trúc đích chưa hoàn thiện.
Quyết định và ảnh hưởng được ghi tại [ADR LOCAL 001](ADR-LOCAL-001.md).

AI là gợi ý mẫu theo bài, chưa phải LLM/RAG hoàn chỉnh. Chưa có chấm nói/viết tự động,
tự tạo nhiều lớp, hồ sơ tài khoản đầy đủ hoặc toàn bộ hoạt động học liệu theo SRS.
Ngân hàng bài kiểm tra chính vẫn ở mã nguồn; học liệu nhập thêm chưa thay thế ngân hàng đó.

Nguồn chuẩn kiến trúc, WBS và yêu cầu ở [thư mục cha](../..) và
[tài liệu quản lý dự án](../../A_PROJECT_MANAGEMENT_DOCUMENTATION/README.md).
Đọc [AGENTS.md](../../AGENTS.md) trước khi phát triển.

- Giữ nguyên tài liệu thành viên và các thay đổi chưa commit của người khác.
- Các mục dataset/docs Git đang ghi nhận bị xóa từ trước không được tự khôi phục.
- Dataset chỉ là tài liệu tham khảo nội bộ. Nội dung bài học mẫu được tự biên soạn.
- Không đưa .env.omni, mật khẩu, khóa, dữ liệu học sinh thật hoặc bản sao cá nhân lên Git.
- Không sao chép toàn bộ sách giáo khoa/audio vào ứng dụng hay phát hành lại tài liệu gốc.
- AI Tutor và AI Dev Assistant là hai thành phần có mục đích riêng.
- Trước nghiệm thu cần chốt danh sách Must, rà chuyên môn, chạy UAT và ghi kết quả người dùng thật.

## Nhật ký tài liệu

Ngày 07/12/2026, README được tổ chức lại theo mã hiện tại. Bổ sung khởi động,
vai trò, mã chương, JSON mẫu, AI tùy chọn, kiểm thử, sao lưu, xử lý lỗi, API và Graphify.
Sửa thông tin cũ cho rằng chưa có phát hành học liệu. Lần cập nhật tài liệu này
không thay đổi mã nguồn hay dữ liệu, không chạy lại bộ kiểm thử ứng dụng.
