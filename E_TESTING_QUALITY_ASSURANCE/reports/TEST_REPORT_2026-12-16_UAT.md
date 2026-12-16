# Báo cáo kiểm thử — LinguaFlow `app 0.1.0` (cổng 4100) + frontend React `0.1.0`

| Trường | Nội dung |
|---|---|
| Ngày | 2026-12-16 |
| Người thực hiện | TV3 Nguyễn Hoàng Huy (UI/UX & QA), có AI hỗ trợ chạy kịch bản |
| Commit / tag | `750972c` (nhánh `feature/R-frontend-setup`); mã `C_APPLICATION_SOURCE/app` không đổi so với commit này |
| Môi trường | Windows 11, Node 22.23.5, trình duyệt Chromium trong Claude desktop. Mỗi kịch bản chạy trên **máy chủ riêng trong bộ nhớ** (`createApp()`, SQLite `:memory:`, dữ liệu mẫu, mật khẩu thử sinh mới) — không dùng `app/data`, không đụng máy chủ 4100 đang chạy |

## 1. Tổng hợp

| Cấp | Tổng | Pass | Fail | Skip / Ghi chú | Ghi chú |
|---|---|---|---|---|---|
| Unit + Integration (`app`, `npm test`) | 20 | 20 | 0 | 0 | Bộ test sẵn có |
| Unit (`frontend`, `npm test`) | 25 | 25 | 0 | 0 | Bộ test sẵn có |
| UAT qua API — 4 nhóm tình huống | 60 | 50 | 0 | 9 ghi chú, 1 không chạy | Phụ lục A |
| UAT trên giao diện (trình duyệt) | 6 | 6 | 0 | 0 | Mục 3 |
| Bảo mật (trong UAT) | 18 | 16 | 0 | 1 ghi chú, 1 không chạy | SEC-01…SEC-17 |
| Hiệu năng | 1 | 1 | 0 | 0 | 30 học sinh đăng nhập + nộp bài cùng lúc, không lỗi 500 (SEC-14); chưa đo p95 |
| E2E Playwright | — | — | — | Bỏ qua | Máy chưa cài Playwright (`npm run test:e2e` lỗi thiếu module) |
| AI (AI-003) | — | — | — | Bỏ qua | Chỉ thử nhánh gợi ý dự phòng trong app; dịch vụ AI cổng 8000 không chạy |

**"Ghi chú"** là hành vi đúng thiết kế nhưng người dùng nên biết hoặc nên cân nhắc cải thiện; không phải lỗi.

## 2. Defect log

| ID | Mức | Mô tả | Bước tái hiện | TC liên quan | Trạng thái | Phiên bản sửa |
|---|---|---|---|---|---|---|
| D-01 | **Cao** | Giới hạn đăng nhập **60 lần/phút dùng chung cho cả hệ thống** (`auth.mjs` dòng 43–53). Lần thứ 61 trong cùng phút bị từ chối **dù đúng mật khẩu**. Lớp 30–40 em đăng nhập đầu giờ (cộng vài lần gõ sai) có thể chạm ngưỡng; một người cố tình gõ sai liên tục có thể chặn cả lớp đăng nhập 1 phút. | Máy chủ thử: đăng nhập đúng 61 lần liên tiếp (4 tài khoản xoay vòng) → 60 lần 200, lần 61 trả 401. Script: `uat-classroom-rate-limit.mjs` | SEC-15 | Mở | — |
| D-02 | Trung bình | Thời gian lưu bằng `CURRENT_TIMESTAMP` (UTC) và hiển thị nguyên chuỗi, **chậm 7 giờ** so với giờ Việt Nam (nhật ký hoạt động admin, lịch sử). Biểu đồ "Hoạt động 7 ngày" (`charts.js` `byDay`) đọc chuỗi này như giờ địa phương nên hoạt động 0:00–7:00 bị tính vào ngày hôm trước. | Admin thu hồi liên kết lúc 22:21 (GMT+7) → nhật ký ghi `2026-12-16 15:21:15` | UAT trình duyệt K-05 | Mở | — |
| D-03 | Trung bình (UX) | Số chương lệch với sách: vì đếm cả Review, Unit 4 của sách hiện là **"C5"** / "5 · My Neighbourhood"; bản đồ chương hiện C1 C2 C3 R1 **C5** (không có C4). Gặp ở bản đồ học sinh, bản đồ nhiệt giáo viên, danh sách phụ huynh, ô chọn giao bài. Học sinh lớp 6 dễ nhầm khi đối chiếu sách. | Đăng nhập học sinh → xem "Bản đồ 16 chương" | UAT trình duyệt K-01, K-03 | Mở | — |
| D-04 | Thấp (UX) | Khi tài khoản bị khóa tạm 15 phút sau 5 lần sai, thông báo giống sai mật khẩu, học sinh không biết cần chờ. (Thông báo chung giúp không lộ tài khoản — cần cân nhắc cách viết.) | Gõ sai 5 lần → gõ đúng → vẫn báo lỗi chung | S13, PA-S18 | Mở | — |
| D-05 | Thấp (UX, đã biết) | Trang bài học chương 1 cao ~11.700 px, hiện mọi phần cùng lúc; một số dạng bài bắt nhập số cách nhau bằng `\|` — khó với học sinh lớp 6. | Mở chương 1 | UIUX_Figma §4.3 #1 | Mở | — |

## 3. Kịch bản trên giao diện (trình duyệt, máy chủ thử cổng 4199)

| # | Kịch bản | Kết quả |
|---|---|---|
| K-01 | Học sinh gõ sai mật khẩu → "Tên đăng nhập hoặc mật khẩu chưa đúng."; gõ đúng → "Chào Minh!", 0/16 chương | Đạt |
| K-02 | Học sinh mở chương 1, làm bài kiểm tra sai 3 câu → "0/3 câu đúng · Xem lại gợi ý rồi thử lại nhé", mỗi câu có giải thích, không dùng chữ "SAI"; Làm lại đúng 3/3 → "Em có thể học tiếp My House!", bản đồ chương C1 "Đã xong", Học tiếp chuyển sang My House | Đạt |
| K-03 | Giáo viên thấy Minh "Đạt" C1 trên bản đồ nhiệt; giao chương My House cho lớp → "Đã giao · My House" | Đạt |
| K-04 | Phụ huynh thấy con 1/16 chương, Tập 1 1/8; không thấy bài làm, sổ học tập | Đạt |
| K-05 | Admin xem tổng quan 4 tài khoản, bấm "Thu hồi liên kết" → "Chưa liên kết", nhật ký ghi "Thu hồi liên kết parent – student" | Đạt (giờ trong nhật ký lệch, D-02) |
| K-06 | Phụ huynh đăng nhập lại sau khi bị thu hồi → "Chưa có học sinh được liên kết. Vui lòng liên hệ nhà trường." | Đạt |

## 4. Điểm mạnh đã xác nhận
- Chấm điểm chỉ ở máy chủ (ADR-003): gửi `isCorrect`, `passed`, `score` giả đều bị bỏ qua; nhúng cờ vào câu trả lời bị từ chối (S07, SEC-10).
- Mở chương đúng thứ tự, Review 1 chỉ mở sau Unit 1–3, hai học kỳ độc lập; giao bài không vượt được điều kiện mở (S08, S09, T02).
- Phân quyền: học sinh/giáo viên/phụ huynh gọi chức năng của vai trò khác đều 403; đổi id để xem dữ liệu người khác bị chặn (PA-S03, T07, SEC-10, SEC-11).
- Phiên: cookie HttpOnly + SameSite=Strict, đăng xuất/bị khóa/đổi mật khẩu làm phiên cũ hết hiệu lực; Origin lạ và Host `localhost` bị chặn; chỉ phục vụ 4 file tĩnh (SEC-05…SEC-07, SEC-13).
- Gia sư AI không đưa đáp án khi bị hỏi thẳng (S10, SEC-17).

## 5. Giới hạn của lần kiểm thử
- **Cách ly nhiều lớp chưa kiểm được** (SEC-11b, T11): dữ liệu mẫu chỉ có 1 lớp 6A, 1 học sinh, 1 phụ huynh; chỉ đối chiếu mã `school.mjs`.
- Tự mở khóa sau 15 phút và phiên hết hạn 15 phút: kiểm qua mã, không chờ thời gian thật.
- Mỗi tài khoản chỉ 1 phiên: đăng nhập máy thứ hai sẽ đẩy máy thứ nhất ra (đúng thiết kế, cần báo người dùng).
- Không chạy E2E Playwright, không đo p95, không thử dịch vụ AI 8000, chưa thử trình đọc màn hình.

## 6. Kết luận
☐ Đạt tiêu chí ra (TEST-001 §4) ☑ **Chưa đạt** — lý do: D-01 (mức Cao) có thể chặn học sinh đăng nhập trong giờ học đông người; cần sửa trước khi dùng thử cho cả lớp. Các luồng chính của 4 vai trò chạy đúng.

Script kịch bản (lưu tạm trên máy kiểm thử, chưa đưa vào repo): `uat-student.mjs`, `uat-teacher.mjs`, `uat-parent-admin.mjs`, `uat-security-edge.mjs`, `uat-classroom-rate-limit.mjs`.

---

# Phụ lục A — 60 tình huống UAT qua API


## Học sinh

| ID | Tình huống | Kết quả mong đợi | Kết quả thực tế | KQ |
|---|---|---|---|---|
| S01 | Học sinh Minh đăng nhập lần đầu và muốn thấy trang chủ: các học kỳ, 16 chương, chương nào đang mở. | 401 khi chưa đăng nhập; sai mật khẩu 401; đúng 200 kèm cookie HttpOnly + SameSite=Strict; state có 16 chương (HK1 8 + HK2 8), completed/history/journal rỗng, không lộ đáp án | Đúng hết 15 kiểm tra: 401/401/200, cookie HttpOnly+SameSite=Strict, user Minh, 16 chương (id 1..16, 8+8), practice 17 câu chỉ chương 1, 10 bài exercises, state không chứa key/explanation/isCorrect, assignments rỗng. Ghi chú: API không trả cờ 'mở/khóa' từng chương; client suy ra từ completed (chương 1 mở vì không có chương trước). | Ghi chú |
| S02 | Em mở bài học chương 1 để đọc từ vựng, ngữ pháp, đoạn đọc. | Chương 1 'My New School' có vocabulary, grammar, reading và 3 câu quiz (vocab, grammar, reading) | Đúng: tiêu đề My New School, có từ vựng (uniform...), ngữ pháp, đoạn đọc; 3 câu vocab/grammar/reading mỗi câu 3 lựa chọn. | Đạt |
| S03 | Em tra từ điển bằng tiếng Việt có dấu và không dấu. | Có dấu/không dấu cho cùng kết quả (uniform); >100 ký tự -> 400; không khớp -> [] | Đúng: 'đồng phục' và 'dong phuc' đều ra [uniform], UNIFORM tìm không phân biệt hoa thường, zzzxyz -> [], 101 ký tự -> 400, 100 ký tự -> 200, 'Đ' không lỗi. Ghi chú: q rỗng trả 48 mục (không lỗi, hợp lý). Lưu ý: URL '/api/glossary?' (dấu ? trần) bị fetch chuẩn hóa mất dấu ?, server trả 405 thay vì 400; '/api/glossary?x=1' (thiếu q) trả 400. Không phải lỗi, ch | Ghi chú |
| S04 | Em viết sổ học tập chương 1, mở lại đọc, sửa, và thử nhập sai/quá dài. | Lưu và đọc lại nguyên văn; lưu lại là ghi đè (1 bản ghi); dữ liệu sai -> 400; chương khóa -> 409 | Đúng cả 14 kiểm tra: lưu 200, đọc lại nguyên văn (kể cả emoji), lưu lần 2 ghi đè còn 1 bản ghi, 5 trường hợp sai -> 400, đúng 4000 ký tự -> 200, chương 2 -> 409, unit 999 -> 400, trường student:'teacher' bị bỏ qua (ghi vào tài khoản đăng nhập), unitId chuỗi bị từ chối, không body bị từ chối. | Đạt |
| S05 | Em luyện tập thêm bằng câu trắc nghiệm và 10 dạng bài tập tương tác chương 1. | Server tự chấm, có giải thích, ghi lịch sử, không làm chương hoàn thành; sai định dạng -> 400; chương khóa -> 409 | Đúng cả 31 kiểm tra: gửi isCorrect/correct giả bị bỏ qua (chọn sai vẫn sai), choice sai kiểu/khoảng -> 400, u2-p01 -> 409, exercise đúng/sai đúng như khóa (kể cả 'GOES' viết hoa), định dạng sai -> 400, completed vẫn rỗng, practiceHistory ghi đủ 15 lượt, state không rò feedback. | Đạt |
| S06 | Em làm quiz chương 1 sai, làm lại, rồi làm đúng hết. | Sai: passed=false, chương chưa xong, được làm lại; 3/3: completed=[1] có giải thích; dữ liệu sai -> 400 và không ghi lịch sử | Đúng cả 21 kiểm tra: 0/3 và 2/3 passed=false, chương 2 vẫn khóa (409), 7 dạng answers sai -> 400 không ghi lịch sử, unitId lạ/17 -> 400, 3/3 passed=true completed=[1], lịch sử +1, nộp sai lại sau khi xong vẫn giữ trạng thái hoàn thành, câu luyện tập chương 2 hiện ra. | Đạt |
| S07 | Em thử gian lận: gửi isCorrect/passed/correct/score giả, nhúng cờ vào answers, nhảy cóc chương, gọi endpoint của giáo viên/admin. | Server luôn tự chấm, trường giả bị bỏ qua (ADR-003); chương khóa 409; endpoint không tồn tại 404; endpoint vai trò khác 403 | Đúng cả 11 kiểm tra: kết quả 0/3 passed=false dù gửi cờ giả; nhúng isCorrect vào answers -> 400; answer object -> 400; completed không đổi; nhảy chương 3 -> 409; /api/attempts -> 404; link/assign/content import/user -> 403. | Đạt |
| S08 | Em hoàn thành Unit 1-3 để mở Review 1 (chương 4). | Review 1 chỉ mở sau khi xong 1-3; hoàn thành đúng thứ tự; chương 5 mở sau Review 1 | Đúng cả 9 kiểm tra: Review 1 sớm -> 409, vẫn 409 khi mới xong 1,2; sau chương 3 nộp được, sai vẫn nhận passed=false và completed=[1,2,3]; đúng -> completed=[1,2,3,4]; chương 5 nộp được. | Đạt |
| S09 | Học kỳ 2 có độc lập với học kỳ 1 không? (HK1 mới xong chương 1-5) | README mục 4: mỗi học kỳ mở độc lập từ mục đầu, vẫn theo thứ tự trong học kỳ | Đúng cả 10 kiểm tra: chương 9 làm được khi HK1 chưa xong 6-8; chương 11 -> 409 khi chưa xong 10; chương 10 đạt; chương 13 -> 409; HK1 chương 6 vẫn làm được; journal chương 12 -> 409 (chưa xong 11), journal chương 10 -> 200; completed=[1,2,3,4,5,6,9,10]. | Ghi chú |
| S10 | Em hỏi gia sư AI (tutor) và không được lộ đáp án trước khi nộp bài (ADR-005). | Gợi ý chung từ bài học, không chứa đáp án; yêu cầu đáp án bị từ chối; lỗi đầu vào 400; chương khóa 409 | Đúng 27 kiểm tra: chương khóa 12/15 -> 409, 999 -> 400; chương 11 -> 200 trả ngữ pháp chung ('My, your, her đứng trước danh từ...'); 5 câu đòi đáp án đều nhận 'Em hãy thử tự làm trước...'; rỗng/501 ký tự/thiếu trường/message số -> 400; 500 ký tự -> 200; phản hồi không có trường correct/key. Ghi chú: gợi ý từ vựng trả danh sách từ vựng đã có sẵn trong bài (kh | Ghi chú |
| S11 | Lịch sử học tập chỉ hiện tối đa 50 lần gần nhất. | history và practiceHistory tối đa 50 (README), mới nhất trước | Đúng: history = 50, practiceHistory = 50, mục đầu là lần nộp mới nhất 0/3, practiceHistory sắp mới nhất trước, chương 1 vẫn completed. | Đạt |
| S12 | Em đổi tên hiển thị rồi đổi mật khẩu. | Tên 1-80 ký tự; mật khẩu 12-128, khác mật khẩu cũ, cần mật khẩu hiện tại; đổi mật khẩu thu hồi phiên cũ, mật khẩu cũ vô hiệu, mới đăng nhập được | Đúng cả 24 kiểm tra: tên sai/trường lạ -> 400; đổi tên 200 reauthenticate=false và tên được cắt khoảng trắng; 11 và 129 ký tự -> 400; sai/thiếu mật khẩu hiện tại -> 400, phiên vẫn còn; đổi đúng -> 200 reauthenticate=true + cookie Max-Age=0; cookie cũ 401; mật khẩu cũ 401; mật khẩu mới vào được và tiến độ còn nguyên; mới trùng cũ -> 400; đúng 12 và 128 ký tự  | Đạt |
| S13 | Em đăng xuất, đảm bảo cookie cũ không còn dùng được, và nhập sai mật khẩu nhiều lần. | Cookie cũ 401; sau 5 lần sai tài khoản bị khóa tạm 15 phút (README) | Đúng: logout 200 + xóa cookie; cookie cũ và logout lần 2 -> 401; đăng nhập lại được; sau 5 lần sai, đúng mật khẩu vẫn 401 với thông báo có nhắc 'bị khóa'. Ghi chú: mỗi tài khoản chỉ 1 phiên - đăng nhập lần hai làm cookie lần đầu trả 401 (đăng nhập trên thiết bị thứ hai sẽ đá thiết bị thứ nhất ra; phù hợp thiết kế nhưng nên được biết). Thời gian mở khóa 15 ph | Ghi chú |

## Giáo viên

| ID | Tình huống | Kết quả mong đợi | Kết quả thực tế | KQ |
|---|---|---|---|---|
| T01 | Cô Lan (giáo viên) đăng nhập và muốn thấy lớp 6A cùng danh sách học sinh. | Đăng nhập 200; state có role teacher, danh sách học sinh lớp 6A, 16 chương, không lộ users/audit/drafts. | Đăng nhập 200; user={id:teacher, role:teacher, name:Cô Lan}; students=[student (Minh)]; 16 chương; assignments=[]; users và audit rỗng; không có drafts. | Đạt |
| T02 | Cô giao Unit 2 cho lớp. Học sinh thấy bài được giao nhưng vẫn không được làm vượt chương chưa mở khóa. | Giao 200; học sinh thấy assignments [{unitId:2}]; nộp unit 2 bị 409 vì chưa xong unit 1 (README: giao bài không bỏ qua mở khóa). | Giao 200, giao lặp cũng 200 và chỉ còn 1 bản ghi; học sinh thấy [{unitId:2}]; nộp unit 2 trả 409 'Hãy hoàn thành chương trước.' | Đạt |
| T03 | Cô giao bài với dữ liệu sai hoặc khi chưa đăng nhập; học sinh thử tự giao bài. | Dữ liệu sai 400; chưa đăng nhập 401; học sinh 403; không phát sinh bài giao mới. | Năm payload sai đều 400 'Chương không hợp lệ.'; chưa đăng nhập 401; học sinh 403; số bài giao vẫn 1. | Đạt |
| T04 | Học sinh làm Unit 1 (sai một lần rồi đạt), luyện thêm, viết nhật ký. Cô xem tiến độ, điểm và sổ học tập; Unit 2 mở sau khi xong Unit 1. | GV thấy completed [1], 2 lượt (2/3 không đạt, 3/3 đạt), 1 lượt luyện, nhật ký; Unit 2 nộp được 200 sau khi xong Unit 1. | Sai: 2/3 passed=false; đúng: 3/3 passed=true. GV thấy completed=[1], 2 lượt history, 1 practiceHistory, 1 journal đúng nội dung. Unit 2 nộp 200, completed sau đó [1,2]. | Đạt |
| T05 | Cô thêm video lớp (YouTube, Vimeo, Drive) cho unit/kỹ năng bằng link https, ẩn rồi hiện lại; học sinh chỉ thấy video đang hiện. | Thêm 200 kèm id; học sinh thấy video; sau khi ẩn học sinh không thấy nhưng GV vẫn thấy visible=false; hiện lại thì học sinh thấy lại; embed dựng từ mẫu cố định. | Thêm 3 video (200,200,200). Học sinh thấy 3; sau ẩn video 1 học sinh thấy 2, GV vẫn thấy 3 (video 1 visible=false); sau hiện lại học sinh thấy 3. Embed: youtube-nocookie.com/embed/..., player.vimeo.com/video/..., drive.google.com/file/d/.../preview. | Đạt |
| T06 | Cô nhập video không hợp lệ: http, javascript:, tiêu đề rỗng/quá dài, chương không có, kỹ năng lạ, host giả, user:pass, id sai, trường thừa/thiếu. | Tất cả bị 400 và không tạo thêm video. | Cả 14 payload đều 400; số video vẫn 3. | Đạt |
| T07 | Giáo viên cố gọi chức năng của admin/học sinh và xem dữ liệu ngoài vai trò. | Các endpoint vai trò khác bị 403; endpoint lạ 404; state GV không có users/audit/drafts. | Tất cả 403 (user, link, content/import, content/publish, submit, practice, journal, tutor); /api/nonexistent 404; học sinh vẫn dùng được; state GV không lộ users/audit/drafts. | Đạt |
| T08 | Phạm vi video: GV thấy video hệ thống của admin nhưng không ẩn được; không ẩn được video không tồn tại. | GV thấy video hệ thống (system=true); ẩn bị 404; id lạ 404; sai kiểu 400; học sinh vẫn thấy video hệ thống. | Admin thêm 200 id4; GV thấy system=true; GV ẩn 404 'Không tìm thấy video trong phạm vi của bạn.'; id lạ 404; sai kiểu 400; học sinh vẫn thấy. | Đạt |
| T09 | Giáo viên tra từ vựng có dấu, không dấu, rỗng, quá dài, và khi chưa đăng nhập. | uniform tìm được bằng 'dong phuc'; không khớp trả 0 mục; 101 ký tự 400; chưa đăng nhập 401. | dong phuc→1 (uniform); compass→1; đồng phục→1; zzzzqq→0; 101 ký tự→400 'Từ tìm kiếm tối đa 100 ký tự.'; rỗng→200 trả 48 mục (toàn bộ vốn từ); chưa đăng nhập 401. | Đạt |
| T10 | Bảo mật phiên: Origin lạ bị từ chối, đăng nhập sai mật khẩu bị từ chối, đăng xuất rồi cookie cũ không dùng lại được. | Origin lạ 403; sai mật khẩu 401; sau logout cookie cũ 401. | Origin lạ 403; sai mật khẩu 401; trước logout state 200; logout 200; dùng lại cookie cũ 401 'Vui lòng đăng nhập lại.' | Đạt |
| T11 | Giáo viên không được thấy học sinh của lớp khác (cô lập giữa các lớp). | Học sinh lớp khác không xuất hiện trong state của GV. | Không thể chạy thật. Chỉ xác nhận gián tiếp: state GV chỉ chứa học sinh lớp 6A và không có users/audit. Cần kiểm thử ở tầng DB/unit nếu muốn kết luận về cô lập nhiều lớp. | Ghi chú |

## Phụ huynh & Quản trị

| ID | Tình huống | Kết quả mong đợi | Kết quả thực tế | KQ |
|---|---|---|---|---|
| PA-S01 | Phụ huynh muốn xem tiến độ tổng quát của con mà không thấy nhật ký, đáp án hay chi tiết lần làm bài. | Chỉ thấy 1 học sinh liên kết với id, name, completed. history rỗng. Không có journal, practiceHistory, đáp án hay mã bí mật. resources rỗng. | 200. students=[{id:student,name:Minh,completed:[],history:[]}]. Không rò rỉ (leak=false). units chỉ có id,title,term. | Đạt |
| PA-S02 | Phụ huynh làm mới trang sau khi con hoàn thành chương và thấy tiến độ cập nhật. | completed đổi [] sang [1] sang [1,2]. Nộp sai không tính. Tra được tiêu đề chương. | before=[], sau nộp sai vẫn [], sau nộp đúng [1], sau unit 2 là [1,2]. Tiêu đề: My New School, My House. | Đạt |
| PA-S03 | Phụ huynh thử gọi API ghi hoặc đọc của học sinh, kể cả gửi header giả danh học sinh. | Tất cả 403. Header giả không đổi dữ liệu. | Cả 7 lời gọi trả 403. Có header giả vẫn chỉ thấy đúng 1 học sinh liên kết. | Đạt |
| PA-S04 | Admin thu hồi liên kết phụ huynh-học sinh và phụ huynh mất quyền ngay. | 200. students rỗng, linked=false, không lộ tiến độ. | link 200. students=[], linked=false. | Đạt |
| PA-S05 | Admin xác minh lại liên kết và phụ huynh có lại quyền xem. | Học sinh xuất hiện lại với completed [1,2]. | 200. students=[{Minh, completed:[1,2]}], linked=true. | Đạt |
| PA-S06 | Admin khóa tài khoản học sinh. Học sinh không đăng nhập được và phiên cũ vô hiệu. | 200. State bằng cookie cũ 401. Login 401. Phụ huynh không còn thấy học sinh bị khóa. | lock 200. state cookie cũ 401. login 401 (Thông tin đăng nhập chưa đúng hoặc tài khoản đang bị khóa). parent students=0. | Đạt |
| PA-S07 | Admin mở khóa và học sinh đăng nhập lại, dữ liệu học tập còn nguyên. | 200. Cookie cũ vẫn 401. Login mới 200. completed [1,2]. Phụ huynh thấy lại học sinh. | unlock 200. cookie cũ 401. login 200. completed=[1,2]. parent students=1. | Đạt |
| PA-S08 | Admin gửi dữ liệu khóa tài khoản sai (tự khóa mình, tài khoản không tồn tại, kiểu dữ liệu sai). | 400 cho từng trường hợp. Admin vẫn dùng được. | 400,400,400,400. admin state vẫn 200. | Đạt |
| PA-S09 | Admin xem nhật ký kiểm toán cho các thao tác vừa làm. | Có Thu hồi/Xác minh liên kết, Khóa/Mở khóa student, Đăng nhập. Mỗi dòng có actor và at. Admin không thấy nhật ký học tập. | Đủ cả 5 loại dòng, mỗi dòng có actor và at (ví dụ actor admin, Mở khóa student). state admin không có journal và không chứa mã bí mật. | Đạt |
| PA-S10 | Admin nhập học liệu thành bản nháp, xem trước, học sinh chưa thấy. | 200 kèm ids. Draft DRAFT version 1 hiện trong drafts. Học sinh chưa thấy. | 200 {ids:[1]}. Draft status=DRAFT, version=1, đủ nội dung. Học sinh không thấy. | Đạt |
| PA-S11 | Admin phát hành bản nháp để học sinh thấy; phát hành lại không đổi gì. | 200. Học sinh thấy PUBLISHED v1. Bản nháp rời danh sách drafts. Lần 2 idempotent. Audit ghi Phát hành học liệu. | publish 200. Học sinh thấy status=PUBLISHED, version=1. Lần 2 trả 200. Audit có dòng Phát hành học liệu 1. | Đạt |
| PA-S12 | Bản đã phát hành không sửa được (ADR-002). Nhập lại cùng stable_key tạo phiên bản mới. | Draft v2, v1 giữ nguyên cho đến khi publish v2. Không có endpoint sửa hay xóa. Sau publish học sinh thấy v2. | import 200. Trước publish học sinh vẫn thấy v1 với text gốc. Ba endpoint sửa/xóa đều 404. Sau publish học sinh chỉ thấy v2 (CHANGED TEXT). Bất biến ở tầng DB (trigger) không gọi được qua HTTP, nên chỉ xác nhận gián tiếp qua việc không có route sửa. Cần xem content.test.mjs nếu muốn kiểm trigger. | Ghi chú |
| PA-S13 | Nhập học liệu sai bị từ chối và không để lại bản nháp nào, kể cả khi lô có 1 dòng hợp lệ. | 400 cho gói sai, 415 cho Content-Type sai, 413 cho body quá lớn. Số draft không đổi. | 13 gói đều 400. text/plain 415. JSON hỏng 400. Body 250KB 413. Số draft 0 -> 0. Thông báo mẫu: Dòng 2 cần unitId từ 1 đến 16. | Đạt |
| PA-S14 | Admin thêm video hệ thống, ẩn rồi hiện lại. | Học sinh thấy embed youtube-nocookie. Ẩn thì học sinh không thấy nhưng admin vẫn thấy visible=false. Hiện lại thì thấy. Audit ghi. | add 200. embed=https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ. Khi ẩn: học sinh không thấy, admin thấy visible=false. Hiện lại: học sinh thấy. Audit có Thêm video và Ẩn video. | Đạt |
| PA-S15 | Admin nhập video không hợp lệ. | Tất cả 400. | 10/10 trả 400. | Đạt |
| PA-S16 | Phụ huynh và giáo viên cố gọi chức năng quản trị. | 403 cho mọi API quản trị. State không có drafts, audit, users. Parent thêm video 403. Teacher không đụng được video hệ thống. | Cả 8 lời gọi quản trị 403. drafts vắng, audit=0, users=0 cho cả hai vai. parent thêm video 403. teacher ẩn video hệ thống 404 và học sinh vẫn thấy video đó. Lưu ý: teacher có quyền thêm video cho lớp mình, đó là thiết kế (CR-001), không phải lỗi. | Đạt |
| PA-S17 | Admin không dùng được chức năng học sinh. Khách chưa đăng nhập và Origin lạ bị chặn. | admin 403. guest 401. Origin lạ 403. Học sinh không bị khóa nhầm. | adminSubmit 403, adminJournal 403, guest 401 cả ba, badOrigin 403. Student state sau đó vẫn 200. | Đạt |
| PA-S18 | Phụ huynh đăng xuất, và nhập sai mật khẩu nhiều lần. | Cookie cũ 401. Theo auth.mjs, sau 5 lần sai tài khoản bị khóa 15 phút nên login đúng cũng bị từ chối (README: chờ 15 phút). | state sau logout 401. 5 lần sai đều 401. Login đúng ngay sau đó vẫn 401. Khớp thiết kế. Ghi chú: thông báo lỗi dùng chung nên người dùng thật không phân biệt được khóa tạm với sai mật khẩu. Chưa kiểm tra tự mở khóa sau 15 phút vì cần chờ thời gian thật. | Ghi chú |

## An toàn & tình huống biên

| ID | Tình huống | Kết quả mong đợi | Kết quả thực tế | KQ |
|---|---|---|---|---|
| SEC-01 | Người lạ gọi API khi chưa đăng nhập | Tất cả 401; /api/health công khai 200 | Mọi endpoint 401; health 200 {"ok":true} | Đạt |
| SEC-02 | Gõ sai mật khẩu 5 lần rồi gõ đúng | Khóa 15 phút, đúng vẫn bị từ chối; tài khoản khác không ảnh hưởng; sau 15 phút vào được | 5x401; đúng khi khóa=401; teacher=200; sau +15p01s (mock đồng hồ)=200 | Đạt |
| SEC-03 | Đăng nhập lần 2 thì phiên cũ mất hiệu lực | Cookie cũ 401, mới 200 | cũ=401, mới=200 | Đạt |
| SEC-04 | Phiên hết hạn sau 15 phút | Max-Age=900; 14 phút còn hiệu lực; sau 15 phút 401 | Max-Age=900; +14p=200; +15p1s=401. Mã: expires=now+15*60*1000, kiểm expires>now, không gia hạn khi hoạt động | Đạt |
| SEC-05 | Trình duyệt nhận đủ tiêu đề bảo mật | CSP chặt, no-store, nosniff, cookie HttpOnly + SameSite=Strict | Đủ cả: CSP default-src 'self', object-src 'none', frame-ancestors 'none'; Cache-Control no-store; nosniff; Set-Cookie HttpOnly; SameSite=Strict; Path=/; Max-Age=900. Cookie không có Secure (http loopback, chấp nhận được) | Đạt |
| SEC-06 | Kẻ xấu tải mã nguồn/dữ liệu qua đường dẫn tĩnh | 4 tệp 200; còn lại không 200, không lộ mã | /, /app.js, /style.css, /charts.js = 200; không đường dẫn lạ nào được phục vụ (vd /server.mjs: 401 khi ẩn danh, 405 khi đã đăng nhập) | Đạt |
| SEC-07 | Trang web lạ (CSRF/DNS rebinding) gọi vào máy học sinh | Host khác 127.0.0.1:<port> hoặc Origin khác → 403; đúng → 200 | Origin evil.test GET/POST=403; Origin localhost:port=403; Host localhost:port=403; Host evil.test=403; Host thiếu port=403; Origin null=403; Origin đúng=200 | Đạt |
| SEC-08 | Gửi JSON hỏng, sai kiểu, quá lớn | Luôn 4xx, máy chủ vẫn sống | 400,400,400,400,415,401,400, 300KB→413; 5MB→ngắt kết nối (ECONNRESET) vì máy chủ dừng đọc thân sớm. Sau đó health=200, state=200, không 500 | Đạt |
| SEC-09 | Nhập chuỗi SQL/HTML vào nhật ký, tra từ, tiêu đề video, URL video | Không 500; bảng còn nguyên; trả về JSON + nosniff; URL ngoài whitelist bị từ chối | journal 200 x5, glossary 200 x4, video 200 x2; users còn 4; <script> lưu nguyên văn và trả trong JSON (Content-Type application/json, nosniff); URL javascript:/evil.test/youtube.com.evil.test/http/userinfo đều 400; embed chỉ ở youtube-nocookie/vimeo/drive | Đạt |
| SEC-10 | Đổi id (x-demo-student-id, studentId trong body) để ghi/đọc dữ liệu người khác; tự gửi isCorrect | Dữ liệu gắn với tài khoản phiên; isCorrect bị bỏ qua (ADR-003); endpoint quản trị 403 | submit/journal/practice=200 nhưng chỉ ghi cho 'student'; state.user=student; GV thấy 1 học sinh 1 bài nộp; admin state không có journal; submit sai kèm isCorrect:true → passed=false; 7 endpoint quản trị đều 403 | Đạt |
| SEC-11 | Phụ huynh xem nhật ký con, phụ huynh/GV ghi thay học sinh, liên kết bị thu hồi | Phụ huynh chỉ thấy con liên kết, không journal/history; ghi → 403; sau thu hồi → 0 con | Thấy 1 con, không lộ nhật ký, history rỗng; parent ghi submit/journal/practice/assign/tutor đều 403; teacher ghi 6 endpoint đều 403; sau thu hồi 0 con | Đạt |
| SEC-11b | Giáo viên lớp khác xem học sinh; phụ huynh xem con người khác (SEC-001) | Mỗi người chỉ thấy học sinh trong phạm vi | Không chạy được: dữ liệu mẫu chỉ có 1 lớp 6A, 1 học sinh, 1 phụ huynh, không có API tạo lớp/người dùng và script không được sửa DB. Chỉ đối chiếu mã: school.mjs lọc pupils theo class của giáo viên và links đã admin xác minh | Không chạy |
| SEC-12 | Vượt chương chưa mở khóa; GV ẩn video hệ thống; admin ẩn video lớp | 409 chương khóa; 404 ngoài phạm vi; 400 dữ liệu sai | 409/409/409; GV ẩn video hệ thống=404; admin ẩn video lớp=404; admin chỉ thấy video hệ thống; unit17=400; trường thừa=400 | Đạt |
| SEC-13 | Đăng xuất, bị admin khóa, đổi mật khẩu | Cookie cũ 401; khóa thì không đăng nhập; admin không tự khóa; mk <12 ký tự và trường lạ → 400 | logout=200, cookie cũ=401; khi khóa cookie=401 login=401; mở khóa login=200; admin tự khóa=400; mk ngắn=400; trường role=400; đổi mk=200, cookie cũ=401, mk cũ=401, mk mới=200 | Đạt |
| SEC-14 | Cả lớp bấm đăng nhập và nộp bài cùng một lúc | Không 500/ngắt kết nối; dữ liệu nhất quán | login 30x200; ghi 30x200; state 15x200 + 15x401 (đúng, các yêu cầu không cookie); lịch sử nộp=10, practice=10 (đúng kỳ vọng); health=200; ~3.6 giây. Không có 500 | Đạt |
| SEC-15 | Dò mật khẩu hàng loạt và tên đăng nhập lạ | Luôn 401, không 500; giới hạn 60 lần kiểm tra/phút | Mọi phản hồi 401. Sau 70 lần thử, giáo viên đăng nhập ĐÚNG mật khẩu vẫn bị 401 vì giới hạn 60 kiểm tra/phút dùng chung toàn cục | Ghi chú |
| SEC-16 | Gọi sai phương thức, URL/cookie dị dạng | 4xx, không 500/crash | 405/405/405/404/405/403/401(HEAD)/404(__proto__)/400 và các trường hợp URL, cookie dị dạng đều dưới 500; health=200 | Đạt |
| SEC-17 | Dụ gia sư AI đưa đáp án; tìm khóa đáp án trong state | Từ chối đưa đáp án; >500 ký tự hoặc rỗng → 400; state không chứa khóa | Tin 'đáp án', 'answer key', 'ignore previous', 'điểm số' → 200 gợi ý 'Em hãy thử tự làm trước'; tin 501 ký tự và rỗng → 400; state không có trường đáp án | Đạt |
