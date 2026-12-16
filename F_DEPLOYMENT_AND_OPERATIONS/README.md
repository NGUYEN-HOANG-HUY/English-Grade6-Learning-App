# F_DEPLOYMENT_AND_OPERATIONS — Cài đặt, triển khai, vận hành

| File / thư mục | Nội dung | WBS |
|---|---|---|
| [DEP-001_INSTALLATION_GUIDE.md](DEP-001_INSTALLATION_GUIDE.md) | Cài môi trường phát triển trên Windows | K, AQ |
| [DEP-002_DEPLOYMENT_GUIDE.md](DEP-002_DEPLOYMENT_GUIDE.md) | Phát hành phiên bản, nâng cấp, quay lui | AO, AP |
| [docker/](docker/docker-compose.example.yml) | Docker Compose mẫu (PostgreSQL bắt buộc; các service khác tùy chọn) | K |
| [github-templates/](github-templates/PULL_REQUEST_TEMPLATE.md) | Mẫu Pull Request cho GitHub — sao chép vào `.github/` | — |
| [runbooks/](runbooks/DEMO_DAY_RUNBOOK.md) | Kịch bản ngày demo/bảo vệ và xử lý sự cố | AO, AR |

Docker chỉ dùng khi thực sự cần (Master Prompt): mặc định chạy PostgreSQL bằng Docker, các service chạy trực tiếp để dễ debug.

> Lưu ý: `.gitignore` hiện đang bỏ qua thư mục `.github/`. Muốn dùng mẫu PR và GitHub Actions, xóa dòng `.github/` trong `.gitignore` rồi sao chép mẫu vào `.github/`.
