# C_APPLICATION_SOURCE — Mã nguồn ứng dụng LinguaFlow

> **Trạng thái:** **v0.4 Walking Skeleton** (WBS `K`) đã chạy được cục bộ. Đây là khung kiểm chứng luồng, dùng dữ liệu DB/provider giả lập và chưa thay thế MVP production. Các thư mục `frontend`, `database` và `shared` hiện vẫn là baseline tài liệu, chưa được dựng thành mã nguồn đầy đủ.

| Thư mục | Công nghệ | Cổng | Phụ trách | Kiến trúc |
|---|---|---|---|---|
| [frontend/](frontend/README.md) | Prototype HTML hiện có; React + TypeScript là đích tiếp theo | 4000 qua backend skeleton | TV3 Huy (giao diện) + TV2 Hậu (logic) | [ARC-003 §3](../A_PROJECT_MANAGEMENT_DOCUMENTATION/07_Tai_lieu_ky_thuat/architecture/ARC-003_COMPONENT.md) |
| [backend/](backend/README.md) | Node.js HTTP dependency-free walking skeleton; Express + TypeScript + Prisma là đích tiếp theo | 4000 | TV2 Hậu | [ARC-003 §1](../A_PROJECT_MANAGEMENT_DOCUMENTATION/07_Tai_lieu_ky_thuat/architecture/ARC-003_COMPONENT.md) |
| [ai-service/](ai-service/README.md) | FastAPI mock provider; LLMProvider/Ollama là đích tiếp theo | 8000 | TV2 Hậu (TV3 kiểm thử) | [AI-001](../A_PROJECT_MANAGEMENT_DOCUMENTATION/07_Tai_lieu_ky_thuat/ai/AI-001_AI_TUTOR_ARCHITECTURE.md) |
| [database/](database/README.md) | PostgreSQL + Prisma schema/migration/seed | 5432 | TV2 Hậu | [DB-001](../A_PROJECT_MANAGEMENT_DOCUMENTATION/07_Tai_lieu_ky_thuat/architecture/DB-001_ERD.md) |
| [shared/](shared/README.md) | Kiểu dữ liệu, enum, hợp đồng API dùng chung FE/BE | — | TV2 + TV3 | [API-001](../A_PROJECT_MANAGEMENT_DOCUMENTATION/07_Tai_lieu_ky_thuat/architecture/API-001_API_SPEC.md) |

```mermaid
flowchart LR
    FE[prototype served by backend :4000] -- REST /api/v1 --> BE[backend skeleton :4000]
    BE -- mock in v0.4; Prisma next --> DB[(database :5432)]
    BE -- REST /v1/tutor --> AI[ai-service :8000]
    AI --> OL[[Ollama :11434]]
    SH[shared] -. types .-> FE
    SH -. types .-> BE
```

## Quy tắc chung
- Nhánh `feature/<ScheduleID>-<ten>` (vd. `feature/U-scoring`) để truy vết về WBS.
- Không commit `.env`; mỗi service có `.env.example`.
- Lệnh chuẩn mỗi service: `dev`, `build`, `test`, `lint`, `typecheck` (FE/BE) hoặc `pytest`, `ruff` (AI).
- Chạy toàn bộ: xem [DEP-001](../F_DEPLOYMENT_AND_OPERATIONS/DEP-001_INSTALLATION_GUIDE.md).

## Chạy walking skeleton hiện tại

```powershell
# Cửa sổ 1 — AI mock
cd C_APPLICATION_SOURCE/ai-service
python -m pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000

# Cửa sổ 2 — backend phục vụ prototype
cd C_APPLICATION_SOURCE/backend
npm run dev

# Cửa sổ 3 — smoke test
npm run smoke
```

Mở `http://127.0.0.1:4000/`. Prototype có bộ chọn **Học kỳ I · Tập 1** hoặc **Học kỳ II · Tập 2**; API cấu hình là `/api/v1/curriculum/terms`. Chi tiết giới hạn và API thử nghiệm xem [DEMO_LOCAL_SKELETON.md](../F_DEPLOYMENT_AND_OPERATIONS/DEMO_LOCAL_SKELETON.md).
