# DEP-001 — Hướng dẫn cài đặt môi trường phát triển (Windows)

| Thuộc tính | Giá trị |
|---|---|
| Phiên bản | v0.1 — 2026-12-01 (hoàn thiện ở WBS AQ khi có mã nguồn) |
| Máy tham chiếu | Laptop 16 GB RAM, Intel Iris Xe, Windows |

## 1. Công cụ cần cài
| Công cụ | Phiên bản | Ghi chú |
|---|---|---|
| Git | bản ổn định mới nhất | Cấu hình `user.name`, `user.email` |
| Node.js | **LTS** hiện hành | Kiểm tra: `node -v` |
| Python | 3.11+ | Kiểm tra: `python --version` |
| PostgreSQL | 16+ (Docker hoặc cài trực tiếp) | |
| Docker Desktop | tùy chọn | Chỉ để chạy PostgreSQL |
| Ollama | bản ổn định mới nhất | ollama.com |
| VS Code + Claude Code | — | |

> Chọn phiên bản thư viện ổn định tại thời điểm triển khai, không dùng bản beta/rc (Master Prompt §5). Ghi phiên bản chốt vào `package.json`/`pyproject.toml`.

## 2. Các bước
```powershell
# 1. Lấy mã nguồn
git clone https://github.com/NGUYEN-HOANG-HUY/English-Grade6-Learning-App.git
cd English-Grade6-Learning-App

# 2. Cơ sở dữ liệu
docker compose -f F_DEPLOYMENT_AND_OPERATIONS/docker/docker-compose.example.yml up -d postgres

# 3. Backend
cd C_APPLICATION_SOURCE/backend
copy .env.example .env      # sửa JWT_SECRET, AI_INTERNAL_KEY
npm install
npx prisma migrate dev
npm run seed
npm run dev                 # http://localhost:4000/api/v1/health

# 4. Frontend (terminal mới)
cd C_APPLICATION_SOURCE/frontend
copy .env.example .env
npm install
npm run dev                 # http://localhost:5173

# 5. AI (terminal mới)
ollama pull <model-đã-chọn-ở-ADR-004>
cd C_APPLICATION_SOURCE/ai-service
python -m venv .venv; .venv\Scripts\activate
pip install -e .
copy .env.example .env
uvicorn app.main:app --reload --port 8000
```

## 3. Kiểm tra nhanh
| Kiểm tra | Kỳ vọng |
|---|---|
| `GET :4000/api/v1/health` | `{ "status": "ok", "db": "up", "ai": "up" }` |
| Đăng nhập `student01` / mật khẩu seed | Vào bản đồ Unit |
| Tắt cửa sổ uvicorn | Health báo `ai: down`, học bài vẫn chạy |

## 4. Lỗi thường gặp
| Lỗi | Cách xử lý |
|---|---|
| `P1001 Can't reach database` | Kiểm tra container postgres, cổng 5432 |
| Ollama chậm, RAM đầy | Đóng trình duyệt thừa; dùng mô hình nhỏ hơn; `MAX_CONCURRENT_GENERATIONS=1` |
| CORS lỗi | `CORS_ORIGIN` trong backend `.env` phải là `http://localhost:5173` |
