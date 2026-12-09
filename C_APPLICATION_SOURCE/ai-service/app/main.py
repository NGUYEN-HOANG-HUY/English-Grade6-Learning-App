from fastapi import FastAPI
from pydantic import BaseModel, Field

app = FastAPI(title="LinguaFlow AI Tutor Skeleton", version="0.4.0")


class TutorRequest(BaseModel):
    student_prompt: str = Field(min_length=1, max_length=1000)
    attempt_submitted: bool = False
    mode: str = "HINT_1"


@app.get("/v1/health")
def health() -> dict[str, str]:
    return {"status": "ok", "provider": "mock", "model": "mock-provider", "version": "0.4.0-skeleton"}


@app.post("/v1/tutor/{mode}")
def tutor(mode: str, request: TutorRequest) -> dict[str, str | bool]:
    if request.attempt_submitted:
        text = "Hãy xem lại quy tắc và tự sửa câu trả lời. Đây là phần giải thích sau khi nộp bài."
        answer_revealed = False
    else:
        text = "Em hãy xác định chủ ngữ là một người hay nhiều người, rồi kiểm tra quy tắc hiện tại đơn."
        answer_revealed = False
    return {
        "text": text,
        "mode": mode,
        "promptVersion": "hint_v1",
        "model": "mock-provider",
        "answerRevealed": answer_revealed,
    }
