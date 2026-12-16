# shared — Hợp đồng dùng chung Frontend ↔ Backend

Một nơi định nghĩa enum và schema để FE và BE không lệch nhau.

## Sẽ chứa
```
shared/
├── src/
│   ├── enums.ts        # Role, VersionStatus, QuestionType, Skill, CefrLevel, AttemptStatus, AiMode (DB-002 §1)
│   ├── schemas/        # zod schema request/response (auth, attempts, ai…)
│   └── errors.ts       # mã lỗi API-001 §1
└── package.json        # npm workspace "@linguaflow/shared"
```

## Ví dụ hợp đồng nộp bài
```ts
// schemas/attempts.ts
export const SaveAnswerRequest = z.object({
  response: z.union([z.string().max(200), z.array(z.string()).max(10), z.record(z.string())]),
}).strict();            // trường lạ như isCorrect -> 400 (ADR-003)
```

## Quy tắc
- Thay đổi file trong `shared/` = thay đổi hợp đồng API → PR phải có người FE và BE cùng duyệt.
- Xóa/đổi nghĩa trường = phá vỡ tương thích → theo VER-001 §4.3.
