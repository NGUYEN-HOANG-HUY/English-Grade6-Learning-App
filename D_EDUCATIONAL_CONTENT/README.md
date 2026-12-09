# D_EDUCATIONAL_CONTENT — Học liệu

Nơi nhóm **biên soạn, kiểm duyệt và quản lý phiên bản** học liệu trước khi nhập vào hệ thống (seed). Đây là dữ liệu nghiệp vụ, tách khỏi mã nguồn.

| Thư mục | Nội dung |
|---|---|
| [curriculum/](curriculum/global-success-6/version-A/curriculum.yaml) | Cây chương trình Global Success 6: 12 Unit × section, theo phiên bản |
| [knowledge-points/](knowledge-points/knowledge_points.yaml) | Điểm kiến thức (ngữ pháp, từ vựng, phát âm) theo Unit, có mã dùng cho analytics |
| [sample-content/](sample-content/unit-01.sample.json) | Từ vựng và câu hỏi mẫu do nhóm biên soạn (Unit 1) |
| [sources-and-licenses/](sources-and-licenses/README.md) | Nguồn tham khảo, quyền sử dụng, quy tắc trích dẫn |

## Quy trình nội dung (khớp vòng đời phiên bản ADR-002)
```mermaid
flowchart LR
    A[Soạn YAML/JSON<br/>trong repo] --> B[PR + review<br/>của PO/GV] --> C[Seed vào phiên bản DRAFT] --> D[Validate trên Admin] --> E[Publish] --> F[Gán cho lớp]
```

## Quy tắc biên soạn
1. **Không chép nguyên văn** bài đọc, hội thoại, bài tập trong SGK. Chỉ dùng: tên Unit, cấu trúc section, danh sách điểm ngữ pháp/chủ đề (thông tin chương trình), và câu ví dụ do nhóm tự viết.
2. Mỗi câu hỏi phải có `knowledge_point`, `skill`, `cefr_level`, giải thích tiếng Việt ≤ 60 từ.
3. Từ vựng: IPA theo từ điển phổ biến, nghĩa tiếng Việt ngắn, ví dụ ≤ 12 từ, trình độ A1–A2.
4. Ảnh minh họa: tự vẽ, ảnh CC0, hoặc emoji — ghi nguồn trong `sources-and-licenses`.
5. `stable_key` không bao giờ đổi khi chỉnh sửa nội dung ở phiên bản sau.

> ⚠️ Tên Unit và điểm ngữ pháp trong các file YAML là **bản nháp từ hiểu biết chung về chương trình**, cần đối chiếu lại với SGK bản nhóm đang dùng (WP `C` trong WBS) trước khi phát hành.
