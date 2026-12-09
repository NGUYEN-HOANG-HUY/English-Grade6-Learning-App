# TEST-001 — Test Plan

| Thuộc tính | Giá trị |
|---|---|
| Phiên bản | v0.2 — bổ sung Parent/Guardian; chờ nhóm/GVHD duyệt · 2026-12-05 |
| WBS | AF (chuẩn bị), AH/AI/AJ (thực thi), AK/AL (UAT) |
| Liên quan | [DOC-002 SRS](../A_PROJECT_MANAGEMENT_DOCUMENTATION/07_Tai_lieu_ky_thuat/requirements/SRS.md), [SEC-001](../A_PROJECT_MANAGEMENT_DOCUMENTATION/07_Tai_lieu_ky_thuat/security/SEC-001_SECURITY_DESIGN.md), [AI-003](ai-evaluation/AI-003_AI_EVALUATION_PLAN.md) |

## 1. Phạm vi
Trong phạm vi: mọi FR Must/Should, NFR-01..10, AI Tutor, AI Dev Assistant, Parent–Student link và Parent Dashboard. Ngoài phạm vi: trình duyệt cũ, thiết bị iOS/Android native, tải > 50 người dùng.

## 2. Kim tự tháp kiểm thử

| Cấp | Công cụ | Đối tượng | Chỉ tiêu |
|---|---|---|---|
| Unit | Vitest (FE/BE), pytest (AI) | Scoring, Leitner, Answer Guard, validator, policy engine | Coverage lõi ≥ 70% (Scoring ≥ 80%) |
| Integration | Vitest + Supertest + PostgreSQL test | API + DB, versioning, phân quyền | Mọi endpoint Must có ≥ 1 test thành công + 1 test lỗi |
| E2E | Playwright | 5 luồng: HS làm bài, HS hỏi AI, GV xem heatmap, Admin phát hành phiên bản, tắt AI | 100% luồng Must pass |
| Bảo mật | Test tự động + checklist | RBAC, IDOR, JWT, input, quyền Parent | TC-SEC-01..09 pass |
| Hiệu năng | k6 hoặc autocannon | API học tập | p95 < 500 ms @ 50 VU |
| AI | Script chạy golden set | Chất lượng + an toàn | Theo AI-003 |
| UAT | Kịch bản thủ công với GV | 4 vai trò | ≥ 90% Must đạt |

## 3. Môi trường
| Môi trường | Mục đích | Dữ liệu |
|---|---|---|
| CI (GitHub Actions) | Unit + integration mỗi PR, MockProvider cho AI | Seed giả, tạo mới mỗi lần |
| Local demo | E2E, hiệu năng, AI thật (Ollama) | Seed Unit 1–2, 2 lớp, 40 HS giả |

## 4. Tiêu chí vào / ra
- **Vào kiểm thử hệ thống (AH):** feature freeze (tag `v1.0.0-rc.1`), CI xanh, seed chạy được.
- **Ra / vào UAT:** 0 Critical, ≤ 3 High có cách xử lý, E2E Must pass.
- **Ra UAT (AL):** ≥ 90% kịch bản Must đạt, biên bản ký.

## 5. Mức độ lỗi
| Mức | Định nghĩa | Ví dụ |
|---|---|---|
| Critical | Sai điểm, lộ dữ liệu, mất lịch sử, không đăng nhập được | HS xem được bài HS khác |
| High | Chức năng Must không dùng được, có cách vòng | Heatmap sai màu |
| Medium | Chức năng Should lỗi | Streak lớp không tăng |
| Low | Giao diện, chính tả | Lệch lề |

## 6. Truy vết
Mỗi test case ghi `FR`/`NFR`/`ADR` nó kiểm chứng ([TC-001](test-cases/TC-001_CORE_TEST_CASES.md)). Release note mỗi phiên bản liệt kê nhóm TC đã chạy (VER-001 §6).
