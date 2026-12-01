# LinguaFlow - English Grade 6 Learning App

Ứng dụng học tiếng Anh dành cho học sinh lớp 6, bám theo chương trình **Global Success**, kết hợp lộ trình học, bài tập, ôn tập ngắt quãng và gia sư AI có ngữ cảnh.

> Dự án đang ở giai đoạn phân tích và thiết kế. Tài liệu nghiên cứu hiện tại nằm trong thư mục `docs/`.

## Mục tiêu

- Hỗ trợ học sinh lớp 6 học theo Unit và Lesson của sách Global Success.
- Tạo vòng lặp học hiệu quả: làm bài → phát hiện điểm kiến thức yếu → nhận gợi ý/giải thích → ôn lại đúng lúc.
- Giúp giáo viên theo dõi tiến độ và các điểm kiến thức mà lớp còn yếu.
- Giữ AI Tutor an toàn: không lộ đáp án trong khi học sinh chưa nộp bài.

## Điểm khác biệt

- **Curriculum Versioning:** quản lý nhiều phiên bản/chương trình sách mà không làm mất dữ liệu học tập cũ.
- **Context-aware AI Tutor:** AI nhận ngữ cảnh Unit, Lesson và điểm kiến thức đang luyện.
- **Answer Guard:** che đáp án đúng khi người học chưa hoàn thành bài làm.
- **Knowledge-point Analytics:** gắn câu hỏi với từng điểm kiến thức để phân tích kết quả cụ thể.
- **Local-first AI:** hướng đến việc chạy mô hình AI bằng Ollama trên máy cục bộ.
- **Ứng xử thân thiện với học sinh:** không dùng bảng xếp hạng công khai cá nhân; ngôn ngữ và giao diện phù hợp với độ tuổi 11-12.

## Chức năng MVP dự kiến

- Lộ trình học theo Unit/Lesson.
- Từ vựng và các dạng bài luyện tập.
- Quiz trắc nghiệm với phản hồi tức thì.
- Từ vựng ôn tập theo mô hình Leitner 5 hộp.
- Gia sư AI theo thang gợi ý:
  1. Câu hỏi dẫn dắt.
  2. Nhắc quy tắc và ví dụ khác.
  3. Giải thích đầy đủ sau khi nộp bài.
- Dashboard cho giáo viên theo điểm kiến thức.
- Nhiều phiên bản nội dung Global Success.

Chức năng chấm phát âm chuyên sâu nằm trong giai đoạn mở rộng, chưa thuộc phạm vi MVP.

## Cấu trúc tài liệu

```text
docs/
└── 01_REQUIREMENTS/
    └── COMPETITOR_ANALYSIS.md
```

`COMPETITOR_ANALYSIS.md` tổng hợp phân tích Duolingo, Khanmigo, ELSA Speak, Quizlet/Wordwall, các nền tảng tiếng Anh tại Việt Nam và đề xuất thay đổi cho kiến trúc, dữ liệu, AI Tutor và trải nghiệm người dùng.

## Quy ước tài liệu

Trong tài liệu phân tích:

- **CB**: thông tin công bố chính thức hoặc đã được công bố trong nghiên cứu.
- **QS**: quan sát được từ sản phẩm.
- **SL**: suy luận của nhóm và chưa phải kiến trúc thực tế của đối thủ.

## Trạng thái phát triển

- [x] Xác định tầm nhìn và định vị sản phẩm.
- [x] Phân tích đối thủ và khoảng trống thị trường.
- [ ] Hoàn thiện tài liệu yêu cầu và đặc tả.
- [ ] Thiết kế kiến trúc và ERD.
- [ ] Xây dựng prototype MVP.
- [ ] Viết và chạy bộ kiểm thử.

## Tài liệu

- [Phân tích đối thủ](docs/01_REQUIREMENTS/COMPETITOR_ANALYSIS.md)