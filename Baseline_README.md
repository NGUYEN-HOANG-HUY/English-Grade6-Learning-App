# Bài 1: Khởi tạo Dự án CNTT

## 1. Bản chất Giai đoạn Khởi tạo Dự án (`Project Initiation`) và Các Thuật ngữ Cốt lõi

Trong doanh nghiệp CNTT, một dự án không bắt đầu bằng việc viết mã nguồn ngay mà bắt đầu từ **Giai đoạn Khởi tạo (`Initiation / Discovery`)** nhằm xác định rõ mục tiêu, phạm vi sơ bộ và quyền hạn trước khi cấp vốn và nhân sự.

### 1.1. Định nghĩa các thuật ngữ dùng trực tiếp trong Bài 1
1. **Bài toán kinh doanh (`Business Problem`) & Điểm nghẽn (`Pain Points`):** Những khó khăn, chậm trễ hoặc thất thoát trong quy trình hiện tại của khách hàng mà dự án cần giải quyết (ví dụ: *thanh toán chậm tại quầy, lệch số liệu tồn kho*).
2. **Sản phẩm bàn giao (`Output / Deliverable`) và Kết quả vận hành (`Outcome / KPI`):**
   - **`Output` (`Deliverable` - Sản phẩm bàn giao):** Phần mềm, phân hệ, tài liệu hoặc thiết bị cụ thể được tạo ra khi kết thúc công việc (ví dụ: *Phân hệ POS bán hàng, Phân hệ Backoffice quản lý kho, Tài liệu thiết kế*).
   - **`Outcome` (Hiệu quả vận hành đo được):** Lợi ích thực tế đo bằng con số cụ thể sau khi đưa phần mềm vào sử dụng (ví dụ: *Giảm thời gian thanh toán trung bình từ 85 giây xuống $\le 25$ giây/hóa đơn; giảm lệch tồn kho từ $4{,}2\%$ xuống $\le 0{,}5\%$*).
3. **Các bên liên quan (`Stakeholders`) và 3 Vai trò điều hành chính:**
   - **`Stakeholder` (Bên liên quan):** Bất kỳ cá nhân hoặc bộ phận nào tham gia vào dự án hoặc chịu ảnh hưởng từ kết quả dự án (Ban giám đốc, Thu ngân, Quản lý kho, Kế toán, Đội dự án CNTT, Nhà cung cấp thiết bị).
   - **`Sponsor` (Nhà tài trợ dự án):** Cấp lãnh đạo phê duyệt ngân sách, ký ban hành Hiến chương dự án (`Project Charter`) và nghiệm thu tổng thể.
   - **`Project Manager - PM` (Quản lý dự án):** Người được `Sponsor` ủy quyền điều phối đội dự án hằng ngày để đạt mục tiêu về phạm vi, tiến độ, chi phí và chất lượng.
   - **`Product Owner - PO` (Chủ sở hữu sản phẩm / Đại diện nghiệp vụ):** Người quyết định quy tắc nghiệp vụ, sắp xếp độ ưu tiên tính năng và kiểm tra nghiệm thu chức năng phần mềm.
4. **Cột mốc (`Milestone`) và Đường cơ sở (`Baseline`):**
   - **`Milestone` (Cột mốc):** Một thời điểm kiểm soát quan trọng đánh dấu việc hoàn tất một giai đoạn lớn của dự án.
   - **`Baseline` (Đường cơ sở):** Kế hoạch về phạm vi, tiến độ và ngân sách **đã được phê duyệt chính thức** sau giai đoạn lập kế hoạch chi tiết. Ở bước Khởi tạo (Bài 1), mọi con số thời gian và chi phí chỉ là **ước tính sơ bộ ban đầu**, chưa phải là `Baseline`.
5. **Các thuật ngữ nghiệp vụ và kỹ thuật trong tình huống siêu thị:**
   - **`SKU` (`Stock Keeping Unit`):** Mã định danh hàng hóa để quản lý từng mặt hàng riêng biệt trong kho và tại quầy.
   - **`POS` (`Point of Sale`) & `Backoffice`:** `POS` là phần mềm bán hàng trực tiếp tại quầy thu ngân; `Backoffice` là phần mềm quản trị hậu cần phía sau (quản lý danh mục hàng, kho, khuyến mãi, báo cáo).
   - **`RBAC` (`Role-Based Access Control` - Phân quyền theo vai trò):** Cơ chế giới hạn quyền thao tác trên phần mềm theo đúng chức danh (ví dụ: Thu ngân chỉ được bán hàng, Quản lý cửa hàng mới được duyệt sửa giá hoặc hủy hóa đơn).
   - **`Audit Log` (Nhật ký kiểm toán hệ thống):** Bản ghi tự động lưu lại *Ai đã làm gì, vào thời điểm nào, giá trị cũ và mới là gì* đối với các thao tác nhạy cảm (sửa giá, xóa hàng, hoàn tiền).
   - **`Must-have` (trong phân loại ưu tiên `MoSCoW`):** Nhóm tính năng bắt buộc phải có thì hệ thống mới đưa vào vận hành (`Go-live`) được, phân biệt với các tính năng mở rộng làm sau.
   - **`Sprint`:** Một chu kỳ phát triển lặp ngắn (thường kéo dài 2 tuần) trong đó đội dự án hoàn thành một nhóm tính năng chạy được để trình diễn (`Demo`) và lấy phản hồi.

---

## 2. Năm Ràng buộc Dự án và Nguyên tắc Đánh đổi (Trade-off Matrix)

Quản lý dự án hiện đại mở rộng "Bộ ba ràng buộc" cổ điển thành **5 yếu tố liên kết chặt chẽ**: **Phạm vi (Scope) – Thời gian (Time) – Chi phí (Cost) – Chất lượng (Quality) – Nguồn lực (Resources)**.

| Yếu tố | Bản chất kiểm soát | Chỉ số đo lường thực tế tại công ty | Quy luật đánh đổi (Trade-off) khi có biến động |
|---|---|---|---|
| **1. Phạm vi (`Scope`)** | Tập hợp tính năng và công việc cam kết bàn giao | Số lượng module / User Story đạt tiêu chí nghiệm thu (`Must-have`) | Tăng phạm vi mà không tăng thời gian/ngân sách sẽ ép giảm chất lượng hoặc gây quá tải đội ngũ |
| **2. Thời gian (`Time`)** | Lịch trình và các mốc bàn giao (`Milestones`) | Độ lệch mốc bàn giao (`Schedule Variance`), tỷ lệ đúng hạn | Rút ngắn thời gian đòi hỏi tăng chi phí (thêm người/công cụ) hoặc cắt giảm phạm vi chưa cấp thiết |
| **3. Chi phí (`Cost`)** | Ngân sách nhân công, thiết bị, bản quyền, hạ tầng | Chi phí thực tế so với dự toán (`Budget Burn Rate`) | Cắt giảm ngân sách buộc phải thu hẹp phạm vi hoặc kéo dài thời gian triển khai theo từng giai đoạn |
| **4. Chất lượng (`Quality`)** | Độ chính xác nghiệp vụ, hiệu năng, bảo mật, ổn định | Tỷ lệ lỗi nghiêm trọng (`Critical/High Defects`), độ sẵn sàng (`Uptime`) | Không được phép hy sinh chất lượng lõi (tính tiền, tồn kho, bảo mật) để chạy theo tiến độ |
| **5. Nguồn lực (`Resources`)** | Đội ngũ kỹ sư, môi trường kiểm thử, thiết bị đầu cuối | Mức tải nhân sự (`Utilization %`), độ sẵn sàng thiết bị | Thiếu nhân sự có kỹ năng chuyên sâu sẽ làm nghẽn tiến độ dù ngân sách vẫn còn |

**Quy tắc thực chiến:** Trong mọi dự án doanh nghiệp, PM phải thống nhất với Sponsor **Ma trận Ưu tiên Ràng buộc** ngay từ đầu: yếu tố nào **Cố định (Fixed)**, yếu tố nào **Chấp nhận điều chỉnh trong biên độ (Constrained)** và yếu tố nào **Linh hoạt (Flexible / Buffer)**.

---

## 3. Lựa chọn Phương pháp Phát triển: Predictive, Agile và Hybrid

Không có mô hình nào tối ưu cho mọi dự án. Doanh nghiệp chọn cách tiếp cận dựa trên **độ ổn định của yêu cầu** và **độ phức tạp khi tích hợp phần cứng/bên thứ ba**:

| Tiêu chí so sánh | Predictive (Waterfall - Theo kế hoạch tuần tự) | Agile (Scrum/Kanban - Lặp ngắn, thích ứng) | Hybrid (Kết hợp Kế hoạch khung & Lặp) |
|---|---|---|---|
| **Đặc điểm yêu cầu** | Rõ ràng, cố định ngay từ đầu, ít thay đổi | Thay đổi thường xuyên theo phản hồi người dùng | Kiến trúc lõi & phần cứng cố định; giao diện & nghiệp vụ chi tiết tinh chỉnh theo đợt |
| **Cách bàn giao** | Bàn giao toàn bộ hệ thống một lần vào cuối dự án | Bàn giao phần mềm chạy được sau mỗi Sprint (2–4 tuần) | Chốt mốc tổng thể (`Milestone`), phát triển module phần mềm theo từng Sprint |
| **Kiểm soát rủi ro** | Phát hiện lỗi tích hợp muộn nếu thiếu kiểm thử sớm | Phát hiện lệch yêu cầu sớm qua buổi Demo mỗi Sprint | Kiểm soát chặt hợp đồng/thiết bị theo mốc, đồng thời lấy phản hồi sớm từ người dùng |
| **Khi nào áp dụng tại công ty** | Mua sắm hạ tầng, nâng cấp phần cứng, dự án pháp규 cố định | Sản phẩm số mới (App tiêu dùng, cổng thương mại điện tử) | **Hệ thống POS + Backoffice siêu thị:** vừa có thiết bị quầy/chuyển đổi dữ liệu, vừa có nghiệp vụ bán lẻ cần duyệt mẫu sớm |

---

## 4. Quản trị Giả định và Ràng buộc (Assumptions & Constraints Log)

Ở thời điểm bắt đầu dự án, lịch và ngân sách chi tiết chưa được phê duyệt thành đường cơ sở (`Baseline`). Mọi con số ước tính ban đầu đều dựa trên:
- **Giả định (`Assumption`):** Điều nhóm tạm chấp nhận là đúng để lập kế hoạch khi chưa có đủ thông tin xác thực (ví dụ: *Giả định siêu thị cung cấp file danh mục hàng hóa chuẩn hóa trước tuần thứ 3*). Trong thực tế, **mỗi giả định phải có người xác minh và hạn xác minh**; nếu giả định sai, nó biến thành Rủi ro hoặc Vấn đề.
- **Ràng buộc (`Constraint`):** Giới hạn cứng từ phía khách hàng, pháp lý hoặc ngân sách mà dự án bắt buộc phải tuân theo (ví dụ: *Hệ thống phải Go-live trước đợt cao điểm mua sắm cuối năm; không được làm gián đoạn quầy thu ngân quá 15 phút trong giờ mở cửa*).

---

## 5. Bốn Nhóm Nguyên nhân Gây Thất bại Dự án CNTT (37 Lỗi Kinh điển)

Theo thống kê thực nghiệm ngành phần mềm (Steve McConnell - *Checklist 37 lỗi thường gặp*), các sai lầm khiến dự án CNTT thất bại chia làm **4 nhóm**:

### 5.1. Nhóm Con người (People: 13 lỗi điển hình)
1. Thiếu sự cam kết và hỗ trợ thực chất từ Nhà tài trợ (`Sponsor`) và quản lý cấp cao.
2. Đội dự án thiếu động lực làm việc do mục tiêu mơ hồ hoặc môi trường kém.
3. Nhân sự yếu kỹ năng chuyên môn hoặc thiếu kinh nghiệm với bài toán nghiệp vụ.
4. Không xử lý kịp thời thành viên làm việc kém hiệu quả, gây ảnh hưởng cả đội.
5. **Anh hùng cá nhân (Heroism):** Phụ thuộc vào một vài cá nhân làm thêm giờ quá mức thay vì có quy trình bền vững.
6. **Bổ sung thêm người vào dự án đang trễ (Định luật Brooks):** Người cũ phải dừng việc để hướng dẫn người mới, làm dự án càng trễ hơn.
7. Không gian làm việc ồn ào, gián đoạn liên tục làm giảm năng suất lập trình.
8. Xung đột giữa đội phát triển (`Developer`) và khách hàng/người dùng cuối.
9. Kỳ vọng không thực tế từ phía lãnh đạo hoặc khách hàng.
10. Thiếu người đại diện nghiệp vụ (`Product Owner`) có quyền quyết định kịp thời.
11. Chính trị nội bộ lấn át các quyết định kỹ thuật và quản trị khách quan.
12. Tư duy "chỉ nghe điều tốt" (*Wishful thinking*), che giấu tin xấu trong báo cáo.
13. Thiếu sự gắn kết và phối hợp giữa các vai trò (BA, Dev, QA, Vận hành).

### 5.2. Nhóm Quy trình (Process: 14 lỗi điển hình)
1. Ước tính thời gian và chi phí quá lạc quan dưới sức ép của cấp trên.
2. Không đánh giá và quản trị rủi ro chủ động ngay từ đầu.
3. Lập kế hoạch sơ sài hoặc bỏ qua bước lập kế hoạch vì vội viết code.
4. Từ bỏ kế hoạch và quy trình kiểm soát ngay khi gặp áp lực tiến độ đầu tiên.
5. Lãng phí thời gian vào giai đoạn đầu mơ hồ mà không chốt được yêu cầu cốt lõi.
6. Cắt giảm thời gian phân tích yêu cầu và thiết kế kiến trúc.
7. Cắt bớt hoạt động đảm bảo chất lượng (review thiết kế, kiểm thử đơn vị, kiểm thử tích hợp).
8. Thiếu kiểm soát thay đổi tự phát (`Scope Creep` / `Feature Creep`).
9. Quản lý không theo dõi sát các mốc nhỏ, để trượt tiến độ từng ngày tích tụ thành trễ lớn.
10. **Ghép nối và tích hợp hệ thống quá muộn (Big-Bang Integration)** vào cuối dự án.
11. Không dùng công cụ ước lượng hoặc dữ liệu lịch sử, chỉ đoán mò cảm tính.
12. Ký hợp đồng giá cố định khi yêu cầu còn hoàn toàn mơ hồ.
13. Báo cáo tiến độ theo cảm tính ("đã xong 90%" kéo dài nhiều tuần) thay vì đo sản phẩm hoàn thành thực tế.
14. Không tổ chức rà soát bài học kinh nghiệm sau từng giai đoạn.

### 5.3. Nhóm Sản phẩm (Product: 5 lỗi điển hình)
1. **Phình đại yêu cầu (`Requirements Gold-plating`):** Đưa vào quá nhiều tính năng phức tạp vượt quá nhu cầu thực sự của người dùng.
2. Thay đổi tính năng liên tục giữa chừng mà không điều chỉnh lại lịch và ngân sách.
3. Lập trình viên tự thêm thắt các tính năng không ai yêu cầu (`Developer Gold-plating`).
4. Yêu cầu viết mơ hồ, đa nghĩa, không có tiêu chí kiểm thử định lượng.
5. Đòi hỏi hiệu năng hoặc độ phức tạp kỹ thuật vượt quá khả năng thực tế của hạ tầng hiện có.

### 5.4. Nhóm Công nghệ (Technology: 5 lỗi điển hình)
1. **Hội chứng chạy theo công nghệ mới (`Silver-Bullet Syndrome`):** Tin rằng một công cụ hoặc framework mới sẽ tự động giải quyết mọi vấn đề quản lý.
2. Ước tính quá cao lượng công sức tiết kiệm được nhờ công cụ/ngôn ngữ mới.
3. Đổi công nghệ, thư viện hoặc nền tảng giữa chừng khi dự án đang chạy.
4. **Thiếu quản lý cấu hình và phiên bản mã nguồn (`Source Code & Version Control`)**, dẫn đến ghi đè code hoặc mất bản build ổn định.
5. Tích hợp thiết bị ngoại vi/phần cứng mà không có môi trường giả lập hoặc thử nghiệm sớm.

---

## 6. Bộ Công cụ Quản lý Dự án Chuẩn Doanh nghiệp (PM Toolchain)

Một dự án phần mềm thực tế luôn thiết lập tối thiểu **3 nhóm công cụ** ngay trong tuần đầu tiên:
1. **Công cụ Quản lý Công việc & Lịch trình (`Work & Schedule Tracking`):** Jira, Azure DevOps Boards, Trello, hoặc Microsoft Project - dùng để quản lý Backlog, Sprint, phân công người phụ trách (`Assignee`) và theo dõi trạng thái (`To Do → In Progress → In Review → Done`).
2. **Công cụ Quản lý Tài liệu & Tri thức (`Knowledge Base / Single Source of Truth`):** Confluence, Notion, hoặc SharePoint/Google Workspace - nơi lưu trữ duy nhất bản Project Charter, SRS, thiết kế, biên bản họp có đánh số phiên bản (`v1.0`, `v1.1`).
3. **Công cụ Quản lý Mã nguồn & Tự động hóa (`Version Control & CI/CD`):** Git (GitHub / GitLab) - quản lý nhánh (`main`, `develop`, `feature/*`), bắt buộc duyệt mã (`Pull/Merge Request`) trước khi gộp để chống lỗi ghi đè.

---

## 7. Cách Tái sử dụng Bộ Bài tập này làm Base cho Dự án Thực tế

Sau khi hoàn thành `ProjectIntroduction.md`, sinh viên có sẵn **Bộ Hồ sơ Khởi tạo Dự án (Project Initiation Pack)** để áp dụng ngay cho đồ án hoặc dự án công ty:
1. Dùng **Biểu mẫu 1 (1-Page Project Charter)** để chốt nhanh mục tiêu, phạm vi và quyền hạn với khách hàng/giảng viên hướng dẫn trong buổi Kick-off.
2. Dùng **Biểu mẫu 2 (Ma trận Ràng buộc & Đánh đổi)** để thống nhất trước nguyên tắc xử lý khi phát sinh yêu cầu mới.
3. Dùng **Biểu mẫu 5 (Checklist Phòng ngừa Lỗi Dự án)** để rà soát sức khỏe dự án vào đầu mỗi tháng.
