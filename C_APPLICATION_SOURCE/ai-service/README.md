# ai-service — AI Tutor Service (Python + FastAPI)

## Walking skeleton v0.4

The minimal FastAPI app is in `app/main.py`. It provides `/v1/health` and a mock tutor endpoint
that never reveals an answer before submission. It has no database access and uses no external model.

Run with `uvicorn app.main:app --reload --port 8000` from this folder.

Dịch vụ **stateless** sinh gợi ý/giải thích cho học sinh. Không truy cập database, không chấm điểm. Thiết kế: [AI-001](../../A_PROJECT_MANAGEMENT_DOCUMENTATION/07_Tai_lieu_ky_thuat/ai/AI-001_AI_TUTOR_ARCHITECTURE.md).

## Cấu trúc sẽ tạo
```
ai-service/
├── app/
│   ├── main.py                # FastAPI app, /v1/health
│   ├── api/routes_tutor.py    # POST /v1/tutor/{mode}
│   ├── agents/tutor_agent.py  # chọn chiến lược theo mode, ghép prompt
│   ├── context/
│   │   ├── bundle.py          # pydantic model Context Bundle (API-001 §3)
│   │   └── answer_guard.py    # Answer Guard lớp 2
│   ├── knowledge/             # truy xuất giải thích chuẩn theo knowledge point
│   ├── retrieval/fts.py       # tìm học liệu Published (MVP: từ khóa)
│   ├── providers/
│   │   ├── base.py            # LLMProvider (ADR-004)
│   │   ├── ollama.py
│   │   └── mock.py            # dùng cho test/CI
│   ├── prompts/               # hint_v1.md, hint2_v1.md, explain_v1.md, vocab_v1.md, practice_v1.md
│   ├── security/
│   │   ├── internal_key.py    # kiểm tra X-Internal-Key
│   │   ├── input_filter.py    # độ dài, mẫu prompt injection, từ cấm
│   │   ├── pii_scrub.py
│   │   └── output_validator.py # Answer Guard lớp 3, độ dài, tiếng Việt
│   └── evaluation/            # ghi log phục vụ AI-003
├── tests/                     # pytest, chạy với MockProvider
├── pyproject.toml
└── .env.example
```

## `.env.example`
```
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=<chọn sau PoC — ADR-004>
INTERNAL_KEY=change-me
PROVIDER=ollama          # ollama | mock
MAX_CONCURRENT_GENERATIONS=1
GENERATION_TIMEOUT_S=18
```

## Hợp đồng
- Vào: Context Bundle (không tên/email HS, không đáp án nếu chưa nộp).
- Ra: `{ text, mode, promptVersion, model, latencyMs }` hoặc lỗi có mã (`MODEL_TIMEOUT`, `OUTPUT_REJECTED`, `INPUT_REJECTED`).

## Phiên bản
v0.4: `/v1/health` · v0.9: đủ 5 mode · v2.x: `speech/`, RAG embedding (VER-001 §2.2).
