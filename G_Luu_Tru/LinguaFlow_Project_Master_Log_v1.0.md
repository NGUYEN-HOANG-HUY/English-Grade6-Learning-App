# LinguaFlow – Project Master Log v1.0

**Ngày lập:** 03/12/2026  
**Hạn hoàn thành nội bộ:** 03/01/2027  
**Ngày chấm đồ án:** 06/01/2027  
**Phạm vi MVP:** Ứng dụng web hỗ trợ học tiếng Anh lớp 6 theo chương trình Global Success  
**Quy mô nhóm:** 3 thành viên

> **Quy ước độ tin cậy:**  
> - **Đã thống nhất:** nội dung đã được người dùng xác nhận trong trao đổi.  
> - **Đề xuất:** phương án tư vấn, cần nhóm/giảng viên phê duyệt trước khi xem là quyết định chính thức.  
> - **Chưa xác nhận:** chưa có bằng chứng về tình trạng triển khai hoặc phê duyệt.

## 1. Tóm tắt dự án

LinguaFlow là dự án xây dựng hệ thống App Web hỗ trợ học tiếng Anh thông minh theo chương trình sách giáo khoa. MVP tập trung vào tiếng Anh lớp 6 – Global Success. Định hướng dài hạn là phát triển thành nền tảng EdTech có thể mở rộng nhiều cấp học, môn học và tổ chức giáo dục; tuy nhiên, không đưa toàn bộ định hướng dài hạn vào phạm vi MVP.

### Mục tiêu kép
1. **Học thuật:** hoàn thành sản phẩm, tài liệu, kiểm thử và demo để phục vụ chấm đồ án.
2. **Tài sản dài hạn:** tổ chức mã nguồn, kiến trúc, nội dung, quyền sở hữu và nhật ký quyết định để có thể tiếp tục phát triển sau đồ án.

## 2. Các mốc thời gian

| Mốc | Ngày | Trạng thái |
|---|---:|---|
| Ngày lập kế hoạch theo ngữ cảnh hiện tại | 03/12/2026 | Đã xác định |
| Hạn hoàn thành trước ngày chấm 3 ngày | 03/01/2027 | Đã xác định theo thông tin người dùng |
| Ngày chấm đồ án | 06/01/2027 | Đã xác định theo thông tin người dùng |

**Lưu ý về 42 ngày:** Giảng viên đề xuất thời lượng tối đa 42 ngày. Tuy nhiên, từ 03/12/2026 đến 03/01/2027 chỉ có 31 ngày chênh lệch (32 ngày nếu tính cả hai đầu mốc). Vì vậy, lịch điều hành phải ưu tiên hạn cứng 03/01/2027; không được tự động kéo deadline sang đủ 42 ngày. Cần xác nhận ngày bắt đầu chính thức và cách tính ngày với giảng viên/nhóm.

### Kế hoạch ngược đề xuất
| Giai đoạn | Thời gian | Kết quả cần có |
|---|---|---|
| Phân tích và chốt phạm vi | 03/12–07/12 | Scope, SRS bản đầu, Use Case, WBS |
| Thiết kế | 08/12–12/12 | Kiến trúc, ERD, Data Dictionary, UI/UX, API draft |
| Nền tảng và xác thực | 13/12–18/12 | Repo, môi trường, DB, đăng nhập, RBAC |
| Chức năng học tập | 19/12–25/12 | Curriculum, Unit/Lesson, tài nguyên, bài tập, chấm điểm |
| Vai trò và tích hợp | 26/12–29/12 | Teacher/Parent/Admin flows, tiến độ, AI Tutor cơ bản nếu đủ điều kiện |
| Kiểm thử và hoàn thiện | 30/12–02/01 | Test report, sửa lỗi, tài liệu, demo rehearsal |
| Đóng băng bản nộp | 03/01 | Release candidate/bản nộp được kiểm tra |
| Dự phòng và chuẩn bị chấm | 04/01–05/01 | Chỉ sửa lỗi nghiêm trọng, kiểm tra môi trường demo |
| Chấm đồ án | 06/01 | Bảo vệ |

## 3. Nhật ký quyết định (Decision Log)

| ID | Quyết định/nội dung | Trạng thái | Ghi chú |
|---|---|---|---|
| DEC-001 | Tên sản phẩm là LinguaFlow | Đã thống nhất | Tên dự án/sản phẩm |
| DEC-002 | Đề tài là App Web hỗ trợ học tiếng Anh thông minh theo chương trình sách giáo khoa | Đã thống nhất | Mô tả đề tài |
| DEC-003 | MVP tập trung tiếng Anh lớp 6 – Global Success | Đã thống nhất | Không mở rộng nhiều khối lớp trong MVP |
| DEC-004 | Nhóm có 3 thành viên | Đã thống nhất | Cần bổ sung tên và phân công thực tế |
| DEC-005 | Parent/Guardian nằm trong MVP | Đã thống nhất | Quyền truy cập phải qua liên kết xác minh |
| DEC-006 | Các vai trò sản phẩm gồm Student, Teacher, Admin, Parent | Đã thống nhất | AI Tutor là tác nhân/dịch vụ AI, không phải tài khoản quản trị |
| DEC-007 | AI Tutor hỗ trợ học tập, không tự chấm/đổi điểm chính thức | Đã thống nhất về nguyên tắc | Backend là nguồn điểm chính thức |
| DEC-008 | Hệ thống học tập cốt lõi phải hoạt động khi AI không khả dụng | Đề xuất kiến trúc đã nêu | Cần ghi vào SRS/NFR và kiểm thử |
| DEC-009 | Ngày hoàn thành nội bộ là 03/01/2027 | Đã thống nhất theo yêu cầu | Trước ngày chấm 3 ngày |
| DEC-010 | Ngày chấm là 06/01/2027 | Đã thống nhất theo yêu cầu | |
| DEC-011 | Công nghệ React/TS, Node/Express/TS, PostgreSQL/Prisma, Python/FastAPI, Ollama | Đề xuất | Nhóm cần xác nhận theo năng lực/thời gian |
| DEC-012 | Thương mại hóa theo hướng EdTech SaaS | Định hướng dài hạn | Không thuộc scope MVP |

## 4. Vai trò và phạm vi chức năng

### 4.1 Student – Học sinh
- Đăng nhập và quản lý thông tin cá nhân trong phạm vi cho phép.
- Học theo Unit/Lesson.
- Học từ vựng, ngữ pháp và tài nguyên học tập.
- Làm bài tập/bài kiểm tra.
- Xem kết quả, lịch sử và tiến độ học tập.
- Nhận hỗ trợ từ AI Tutor trong phạm vi được thiết kế.

### 4.2 Teacher – Giáo viên
- Quản lý lớp được phân công.
- Xem danh sách và tiến độ học sinh thuộc lớp được phân công.
- Giao bài tập và theo dõi kết quả.
- Hỗ trợ học sinh và rà soát nội dung theo quyền.

### 4.3 Admin – Quản trị viên
- Quản lý tài khoản và phân quyền.
- Quản lý lớp, nội dung, chương trình và cấu hình.
- Quản lý phiên bản học liệu.
- Theo dõi nhật ký hệ thống và vận hành.

### 4.4 Parent/Guardian – Phụ huynh/người giám hộ
- Đăng nhập.
- Gửi yêu cầu liên kết với học sinh.
- Chỉ xem dữ liệu sau khi liên kết được xác minh/phê duyệt.
- Xem tiến độ, điểm/kết quả chính thức và lịch sử cơ bản.
- Có thể hủy liên kết; quyền truy cập phải bị thu hồi.

### 4.5 AI Tutor
- Giải thích kiến thức và hướng dẫn học tập.
- Đề xuất nội dung ôn tập dựa trên dữ liệu được phép truy cập.
- Không thay thế giáo viên.
- Không tự quyết định điểm chính thức hoặc sửa kết quả.
- Phải hạn chế dữ liệu cá nhân và có phương án khi AI lỗi/không khả dụng.

**Phân biệt:** AI Development Assistant là công cụ hỗ trợ nhóm phát triển phần mềm, không phải vai trò người dùng của sản phẩm LinguaFlow.

## 5. Quy tắc nghiệp vụ và bảo mật trọng yếu

1. Backend là nguồn xác thực điểm chính thức; không tin `score` hoặc `is_correct` do Frontend tự gửi.
2. Parent chỉ truy cập học sinh có quan hệ liên kết đã được xác minh và còn hiệu lực.
3. Khi liên kết Parent–Student bị thu hồi, quyền truy cập phải bị thu hồi ngay.
4. Ghi audit log cho thao tác nhạy cảm: liên kết, phê duyệt, thu hồi, thay đổi quyền, sửa nội dung/điểm.
5. Không để dữ liệu của tổ chức/lớp/học sinh bị truy cập chéo trái phép.
6. Không sao chép/phân phối thương mại nội dung sách giáo khoa khi chưa có quyền phù hợp; ưu tiên nội dung tự biên soạn hoặc được cấp phép.
7. Dữ liệu trẻ em cần được xử lý thận trọng, tối thiểu hóa dữ liệu và giới hạn mục đích sử dụng.
8. Hệ thống học tập cốt lõi không phụ thuộc bắt buộc vào AI.

### Quan hệ Parent–Student đề xuất
Thực thể `PARENT_STUDENT_LINKS`:
- `id` (UUID, PK)
- `parent_id` (FK → USERS)
- `student_id` (FK → USERS)
- `relationship` (parent/guardian)
- `status` (PENDING, APPROVED, REJECTED, REVOKED)
- `requested_at`, `approved_at`
- `approved_by` (FK → USERS, nullable tùy workflow)

Một phụ huynh có thể liên kết nhiều học sinh; một học sinh có thể có nhiều người giám hộ được xác minh nếu chính sách cho phép. Quy trình xác minh cuối cùng cần nhóm/giảng viên duyệt; không mặc định chỉ dùng email hoặc mã học sinh là đủ.

## 6. Kiến trúc và công nghệ

### 6.1 Baseline công nghệ đề xuất – chưa phải quyết định cuối cùng
| Lớp | Công nghệ |
|---|---|
| Frontend | React + TypeScript + Tailwind CSS |
| Backend | Node.js + Express + TypeScript |
| Database | PostgreSQL + Prisma ORM |
| AI Service | Python + FastAPI |
| Local AI | Ollama |
| Testing | Vitest, Playwright, pytest |
| Version control | Git + GitHub |

### 6.2 Nguyên tắc kiến trúc
- Modular Monolith cho core learning; AI Service tách riêng nếu đủ nguồn lực.
- Không triển khai microservices phức tạp cho nhóm 3 người trong thời hạn ngắn.
- Tách version phần mềm, API, schema DB, curriculum content và AI model/prompt.
- Curriculum versioning không được ghi đè/xóa lịch sử học tập cũ.
- Có `.env.example`, không commit secrets.
- Pin dependency và lưu lockfile.
- Thiết kế quyền truy cập theo vai trò và theo phạm vi dữ liệu.

## 7. Phạm vi MVP theo MoSCoW

| Mức | Phạm vi |
|---|---|
| Must Have | Authentication, RBAC, nội dung lớp 6, Unit/Lesson, từ vựng/ngữ pháp, bài tập, backend scoring, lịch sử và tiến độ |
| Must Have | Teacher flow cơ bản, Parent–Student verification, Parent dashboard cơ bản, Admin quản lý tài khoản/nội dung |
| Should Have | AI Tutor cơ bản, gợi ý học tập |
| Could Have | Thông báo, báo cáo nâng cao, gợi ý AI cho phụ huynh |
| Won't Have trong MVP | Thanh toán thật, marketplace, đa cấp học hoàn chỉnh, multi-tenant enterprise đầy đủ, AI Agent tự động phức tạp |

Nếu thời gian không đủ, giảm độ sâu của AI và báo cáo nâng cao trước; không hy sinh bảo mật Parent–Student, chấm điểm chính xác hoặc luồng học tập cốt lõi.

## 8. Nhật ký tài liệu cần quản lý

| Mã | Tài liệu | Trạng thái |
|---|---|---|
| DOC-01 | Project Charter / Scope | Cần xác nhận |
| DOC-02 | WBS và lịch 42 ngày/điều chỉnh theo deadline | Cần hoàn thiện |
| DOC-03 | SRS | Cần hoàn thiện |
| DOC-04 | Use Case Diagram + đặc tả | Cần hoàn thiện |
| DOC-05 | Activity/Sequence Diagrams | Cần hoàn thiện |
| DOC-06 | C4 Architecture + ADR | Cần hoàn thiện |
| DOC-07 | ERD + Data Dictionary | Cần hoàn thiện |
| DOC-08 | API Specification | Cần hoàn thiện |
| DOC-09 | UI/UX Prototype | Cần xác nhận |
| DOC-10 | Test Plan, Test Cases, Test Report | Cần hoàn thiện |
| DOC-11 | User Manual | Cần hoàn thiện |
| DOC-12 | Deployment/Technical Guide | Cần hoàn thiện |
| DOC-13 | Báo cáo đồ án và slide bảo vệ | Cần hoàn thiện |

## 9. Phân công nhóm

Phân công sau đây chỉ là **đề xuất ban đầu**, cần thay bằng tên và năng lực thực tế của 3 thành viên.

| Vai trò đề xuất | Trách nhiệm |
|---|---|
| Thành viên 1 | Điều phối, BA/SRS, UI/UX, Frontend |
| Thành viên 2 | Backend, API, Authentication, RBAC |
| Thành viên 3 | Database, Curriculum, Assessment, AI Service, QA |
| Cả nhóm | Review code, tích hợp, kiểm thử, báo cáo, demo |

## 10. Rủi ro chính

| ID | Rủi ro | Mức độ | Biện pháp |
|---|---|---|---|
| R-01 | Scope quá lớn so với thời gian | Cao | Khóa MVP, MoSCoW, change control |
| R-02 | Tích hợp frontend/backend trễ | Cao | API contract sớm, tích hợp liên tục |
| R-03 | Parent xem nhầm dữ liệu học sinh | Rất cao | Authorization theo quan hệ, test negative cases, audit |
| R-04 | AI không ổn định/chậm/tốn tài nguyên | Trung bình | AI optional, fallback không AI |
| R-05 | Nội dung SGK chưa rõ quyền sử dụng | Cao | Tự biên soạn/cấp phép, rà soát trước phát hành |
| R-06 | Lỗi chấm điểm | Cao | Chấm ở backend, unit/integration tests |
| R-07 | Không kịp báo cáo/demo | Cao | Viết tài liệu song song, đóng băng 03/01 |

## 11. Nhật ký phát triển hằng ngày – mẫu

| Ngày | Thành viên | Công việc dự kiến | Kết quả thực tế | Commit/PR | Vướng mắc | Việc tiếp theo |
|---|---|---|---|---|---|---|
| YYYY-MM-DD | Tên | | | | | |

## 12. Nhật ký thay đổi yêu cầu – mẫu

| CR ID | Ngày | Yêu cầu thay đổi | Lý do | Tác động phạm vi/thời gian | Người duyệt | Trạng thái |
|---|---|---|---|---|---|---|
| CR-001 | | | | | | Proposed |

## 13. Nhật ký lỗi và kiểm thử – mẫu

| Bug ID | Ngày | Mô tả | Mức độ | Người phụ trách | Cách tái hiện | Trạng thái |
|---|---|---|---|---|---|---|
| BUG-001 | | | | | | Open |

## 14. Định hướng tài sản và thương mại hóa sau đồ án

Định hướng dài hạn được thảo luận:
- B2C: học sinh/phụ huynh.
- B2B: trung tâm ngoại ngữ/trường học.
- B2B2C: tổ chức giáo dục cung cấp dịch vụ cho người học.
- Freemium/Premium/Family/Organization.
- Mở rộng từ tiếng Anh lớp 6 sang các lớp/môn học khác sau khi kiểm chứng MVP.

**Không thuộc phạm vi bắt buộc của bản nộp:** thanh toán thật, thành lập doanh nghiệp, mở rộng đa trường hoàn chỉnh, marketplace. Trước thương mại hóa cần rà soát quyền sở hữu trí tuệ, thỏa thuận nhóm, quy định trường, giấy phép nội dung, pháp luật dữ liệu và nghĩa vụ kinh doanh.

## 15. Các câu hỏi còn mở cần nhóm xác nhận

1. Ngày bắt đầu chính thức của dự án là ngày nào? 42 ngày được tính từ mốc nào?
2. Giảng viên yêu cầu nộp những thành phần nào vào 03/01: source code, báo cáo, sản phẩm deploy hay tất cả?
3. Có rubric/mẫu báo cáo/hướng dẫn đồ án chính thức của giảng viên chưa?
4. Nhóm đã chốt stack công nghệ chưa?
5. Tên và năng lực từng thành viên, phân công thực tế?
6. Quy trình xác minh Parent–Student sẽ do Admin hay Teacher có thẩm quyền phê duyệt?
7. AI Tutor có phải chức năng bắt buộc theo rubric hay chỉ là điểm cộng?
8. Nội dung học liệu được tự biên soạn hay có nguồn được cấp phép?

## 16. Quy tắc cập nhật Master Log

- Mỗi quyết định mới có ID `DEC-xxx`.
- Mỗi yêu cầu thay đổi có ID `CR-xxx`.
- Mỗi lỗi có ID `BUG-xxx`.
- Mỗi bản phát hành có ID/version và release notes.
- Không xóa quyết định cũ; ghi quyết định thay thế và lý do.
- Mọi nội dung chưa được nhóm/giảng viên xác nhận phải giữ nhãn **Đề xuất** hoặc **Chưa xác nhận**.
- Cập nhật nhật ký sau mỗi buổi họp hoặc mốc bàn giao.

---
**Trạng thái tài liệu:** Bản tổng hợp từ các nội dung đã trao đổi; chưa thay thế SRS chính thức, biên bản họp nhóm hoặc hướng dẫn của giảng viên.
