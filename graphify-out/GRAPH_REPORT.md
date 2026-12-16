## LinguaFlow · Hướng dẫn cho phiên AI tiếp theo

Đọc README và VER-001 để xác định phiên bản. Tra WBS.csv trực tiếp trước khi đề xuất việc mới. Bản v0.2 đang chờ duyệt, thiết kế trong tài liệu chưa chứng minh chức năng đã chạy. Ưu tiên DB-001 hiện hành hơn ERD_v1.1_ban_truoc. Xem schema.draft.prisma riêng khi cần tên cột.

Tại thư mục gốc, chạy trong PowerShell (chỉ ảnh hưởng phiên hiện tại)

```powershell
$env:PYTHONPATH = (Resolve-Path 'graphify-out/.deps').Path
$env:PYTHONUTF8 = '1'
graphify query 'UC-P01' --budget 600
```

Với phụ huynh, đối chiếu USE_CASES.md §UC-P01/02, SEC-001 §quyền phụ huynh, API-001 và TC-001. Chỉ cho xem tiến độ tổng hợp và bài đã hoàn thành khi quan hệ đã xác minh còn ACTIVE. Thu hồi phải chặn ngay.

**Phạm vi** — 69 tệp đầu vào, 68 tệp có nút. Không có nút từ audit-event.schema.json. Không quét kho con Nhom2_QLDACNTT, kho lưu trữ, học liệu, tệp môi trường. WBS.csv, Prisma và JSONL chưa được lập chỉ mục trực tiếp. 19 tài liệu chỉ báo số dòng có nội dung, được đánh dấu đọc lại. Đã loại 3 cạnh tự trỏ, 19 cạnh được gộp khi bỏ hướng. Xem nguồn trước khi dựa vào liên hệ suy luận. Chi phí token không đo được, số 0 trong thống kê là giá trị giữ chỗ.

# Graph Report - English-Grade6-Learning-App  (2026-12-06)

## Corpus Check
- Corpus is ~45,735 words - fits in a single context window. You may not need a graph.

## Summary
- 324 nodes · 436 edges · 31 communities (21 shown, 10 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 28 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Quyền phụ huynh
- Học với AI Tutor
- Chính sách công cụ
- Kiểm thử phân quyền
- Giao diện học tập
- Nghiên cứu đối thủ
- Phạm vi dự án
- Phiên bản học liệu
- Dịch vụ PostgreSQL
- Duyệt thao tác AI
- Kiến trúc ứng dụng
- Xuất bản học liệu
- Chấm điểm và ôn tập
- Dịch vụ AI Tutor
- Bảo vệ đáp án
- Bộ chuyển đổi LLM
- Ôn tập Leitner
- Phân tách hai AI
- Khởi tạo dự án
- Gợi ý dự phòng
- Quy trình trợ lý
- Duyệt thay đổi
- Giao tiếp API
- Hiện trạng triển khai
- Chế độ gợi ý
- Mẫu quyết định
- Kiến trúc đối thủ
- Ưu tiên yêu cầu
- Chế độ trợ lý
- Rủi ro dự án

## God Nodes (most connected - your core abstractions)
1. `DOC-003 Competitor Analysis` - 28 edges
2. `LinguaFlow Grade 6 Learning System` - 15 edges
3. `UX-001 Design System` - 14 edges
4. `DOC-001 Project Initiation Charter` - 13 edges
5. `UX-002 Wireframes and Screen Flows` - 12 edges
6. `DOC-005 Scope Baseline` - 11 edges
7. `SEC-001 Security Design` - 11 edges
8. `AI Tutor` - 10 edges
9. `ADR-003 backend-only scoring` - 10 edges
10. `Technical Documentation Index` - 10 edges

## Surprising Connections (you probably didn't know these)
- `ParentStudentLink entity` --conceptually_related_to--> `Draft Prisma Parent-Student Schema`  [INFERRED]
  A_PROJECT_MANAGEMENT_DOCUMENTATION/07_Tai_lieu_ky_thuat/architecture/DB-001_ERD.md → C_APPLICATION_SOURCE/database/README.md
- `ADR-005 system-level Answer Guard` --conceptually_related_to--> `AI Answer Guard Test Cases`  [INFERRED]
  A_PROJECT_MANAGEMENT_DOCUMENTATION/07_Tai_lieu_ky_thuat/architecture/adr/ADR-005_answer-guard.md → E_TESTING_QUALITY_ASSURANCE/test-cases/TC-001_CORE_TEST_CASES.md
- `AI Tutor` --conceptually_related_to--> `Stateless AI Tutor Service`  [INFERRED]
  A_PROJECT_MANAGEMENT_DOCUMENTATION/07_Tai_lieu_ky_thuat/ai/AI-001_AI_TUTOR_ARCHITECTURE.md → C_APPLICATION_SOURCE/ai-service/README.md
- `ADR-001 modular monolith with separate AI service` --conceptually_related_to--> `Modular Monolith Backend`  [INFERRED]
  A_PROJECT_MANAGEMENT_DOCUMENTATION/07_Tai_lieu_ky_thuat/architecture/adr/ADR-001_modular-monolith.md → C_APPLICATION_SOURCE/backend/README.md
- `ADR-003 backend-only scoring` --conceptually_related_to--> `Server-Side Scoring Module`  [INFERRED]
  A_PROJECT_MANAGEMENT_DOCUMENTATION/07_Tai_lieu_ky_thuat/architecture/adr/ADR-003_server-side-scoring.md → C_APPLICATION_SOURCE/backend/README.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Student learning cycle** — a_project_management_documentation_07_tai_lieu_ky_thuat_architecture_arc_004_sequence_activity_student_learning_activity_loop, a_project_management_documentation_07_tai_lieu_ky_thuat_architecture_arc_004_sequence_activity_quiz_scoring_and_progress_sequence, a_project_management_documentation_07_tai_lieu_ky_thuat_architecture_arc_004_sequence_activity_pre_submission_ai_hint_sequence [EXTRACTED 1.00]
- **AI Tutor defense in depth** — a_project_management_documentation_07_tai_lieu_ky_thuat_ai_ai_001_ai_tutor_architecture_context_bundle, a_project_management_documentation_07_tai_lieu_ky_thuat_ai_ai_001_ai_tutor_architecture_three_layer_answer_guard, a_project_management_documentation_07_tai_lieu_ky_thuat_ai_ai_001_ai_tutor_architecture_ai_output_validator [EXTRACTED 1.00]
- **Four system roles: student, teacher, parent, administrator** — a_project_management_documentation_07_tai_lieu_ky_thuat_requirements_srs_student, a_project_management_documentation_07_tai_lieu_ky_thuat_requirements_srs_teacher, a_project_management_documentation_07_tai_lieu_ky_thuat_requirements_srs_parent, a_project_management_documentation_07_tai_lieu_ky_thuat_requirements_srs_admin [EXTRACTED 1.00]
- **Parent access is bounded by verified active link and aggregate progress** — a_project_management_documentation_07_tai_lieu_ky_thuat_requirements_srs_parent, a_project_management_documentation_07_tai_lieu_ky_thuat_requirements_srs_link, a_project_management_documentation_07_tai_lieu_ky_thuat_requirements_srs_progress [EXTRACTED 1.00]
- **MVP flow links versioned content, scoring, progress and AI safety** — a_project_management_documentation_07_tai_lieu_ky_thuat_requirements_srs_curriculum, a_project_management_documentation_07_tai_lieu_ky_thuat_requirements_srs_scoring, a_project_management_documentation_07_tai_lieu_ky_thuat_requirements_srs_proactive, a_project_management_documentation_07_tai_lieu_ky_thuat_project_doc_005_bt02_scope_baseline_e2e [EXTRACTED 1.00]
- **Parent access control combines role, active verified link and immediate revocation** — a_project_management_documentation_07_tai_lieu_ky_thuat_security_sec_001_security_design_rbac_scope, a_project_management_documentation_07_tai_lieu_ky_thuat_security_sec_001_security_design_parent_access, a_project_management_documentation_07_tai_lieu_ky_thuat_requirements_srs_link [EXTRACTED 1.00]
- **AI Development Assistant Safety Control Loop** — b_ai_assistant_architecture_ai_002_ai_dev_assistant_architecture_agent_core, b_ai_assistant_architecture_ai_002_ai_dev_assistant_architecture_policy_engine, b_ai_assistant_architecture_ai_002_ai_dev_assistant_architecture_human_approval, b_ai_assistant_architecture_ai_002_ai_dev_assistant_architecture_audit_log_component [EXTRACTED 0.95]
- **LinguaFlow Application Service Stack** — c_application_source_readme_frontend, c_application_source_readme_backend, c_application_source_readme_ai_service, c_application_source_readme_database, c_application_source_readme_shared_contracts [EXTRACTED 0.95]

## Communities (31 total, 10 thin omitted)

### Community 0 - "Quyền phụ huynh"
Cohesion: 0.08
Nodes (33): Parent and guardian progress endpoints, Verified active parent-student link, Parent or guardian actor, Audit Logger, Parent Links module, Read-only Parent Dashboard, AI conversation and audit records, ParentStudentLink entity (+25 more)

### Community 1 - "Học với AI Tutor"
Cohesion: 0.10
Nodes (23): Simulated Quiz and AI Tutor Panel, Three-Level AI Tutor Panel, User Manual Outline, Local AI Proof of Concept and Latency Target, End-to-End MVP Acceptance Flow, AI Prompt and Model Evaluation Gate, Administrator Role, Versioned REST API v1 (+15 more)

### Community 2 - "Chính sách công cụ"
Cohesion: 0.08
Nodes (24): audit, hash_chain, path, commands, allow, deny_patterns, mode, limits (+16 more)

### Community 3 - "Kiểm thử phân quyền"
Cohesion: 0.09
Nodes (24): AI Tutor Answer Guard, Modular Monolith Backend, Parent Links and Read-Only Progress Module, Server-Side Scoring Module, Draft Prisma Parent-Student Schema, Parent Progress Dashboard, Strict Attempt Request Contract, AI Tutor Golden Set (+16 more)

### Community 4 - "Giao diện học tập"
Cohesion: 0.10
Nodes (20): LinguaFlow UX-002 Interactive Prototype, Simulated Teacher Heatmap, Interactive Student Unit Map, Version Roadmap Visualization, Knowledge-Point Heatmap Cell, Clarity Before Delight, UX-001 Design System, Encouraging Non-Judgmental Feedback (+12 more)

### Community 5 - "Nghiên cứu đối thủ"
Cohesion: 0.15
Nodes (18): Knowledge-Point Analytics, Birdbrain Exercise Difficulty Model, British Council CEFR Learning Resources, Skill and CEFR Tags, DOC-003 Competitor Analysis, Duolingo Learning Path and Gamification, ELSA Speak Pronunciation Scoring, Vocabulary Exercise Template Engine (+10 more)

### Community 6 - "Phạm vi dự án"
Cohesion: 0.23
Nodes (17): Baseline and Documentation Change Log, Scope Change Control, DOC-001 Project Initiation Charter, Three-Member Ten-Week MVP Constraint, Measurable MVP Success Criteria, DOC-005 Scope Baseline, Final Project Report Outline, Change Request Approval Process (+9 more)

### Community 7 - "Phiên bản học liệu"
Cohesion: 0.11
Nodes (16): Unit to Lesson curriculum structure, Grade 6 student actor, Curriculum versioning module, Simulated Curriculum Version Manager, Curriculum Version B Release Dry Run, Unit 1–2 Curriculum Seed, API Backward Compatibility, Six Independent Version Axes (+8 more)

### Community 8 - "Dịch vụ PostgreSQL"
Cohesion: 0.12
Nodes (16): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, interval, retries, test, container_name, environment (+8 more)

### Community 9 - "Duyệt thao tác AI"
Cohesion: 0.15
Nodes (13): Agent Core, Audit Log Component, Context Manager, Human Approval, Ollama and Mock Model Provider, Policy Engine, Repository Indexer, Tool System (+5 more)

### Community 10 - "Kiến trúc ứng dụng"
Cohesion: 0.17
Nodes (9): FastAPI AI Service, lf-dev command line assistant, Local Ollama runtime, Node Express API Server, PostgreSQL database, React web application, API business modules, LinguaFlow project constraints (+1 more)

### Community 11 - "Xuất bản học liệu"
Cohesion: 0.20
Nodes (7): Curriculum publish and class assignment sequence, CurriculumVersion entity, KnowledgePoint entity, QuestionAttempt entity, Earlier ERD v1.1 snapshot, Earlier exercise vocabulary mapping, Earlier help trigger model

### Community 12 - "Chấm điểm và ôn tập"
Cohesion: 0.24
Nodes (6): Scoring Module, Quiz attempt submission endpoint, Progress and Leitner module, Scoring module component, Teacher analytics dashboard, Quiz scoring and progress sequence

### Community 13 - "Dịch vụ AI Tutor"
Cohesion: 0.31
Nodes (10): AI Tutor Context Bundle, Tutor Context Bundle, MockProvider for AI Tests and CI, Stateless AI Tutor Service, AI Tutor Service, LinguaFlow Application Architecture, Backend API Server, PostgreSQL and Prisma Database (+2 more)

### Community 14 - "Bảo vệ đáp án"
Cohesion: 0.31
Nodes (5): AI output validator, Context Bundle, Prompt injection input filter, Published approved learning content, Pre-submission AI hint sequence

### Community 15 - "Bộ chuyển đổi LLM"
Cohesion: 0.25
Nodes (4): LLMProvider adapter, MockProvider, OllamaProvider, Ten-week local-first MVP

### Community 16 - "Ôn tập Leitner"
Cohesion: 0.33
Nodes (4): Architecture Decision Record catalogue, Golden set AI evaluation, Leitner spaced repetition, Student learning activity loop

### Community 18 - "Khởi tạo dự án"
Cohesion: 0.40
Nodes (5): Hybrid project delivery, Project initiation and baseline, Project initiation pack, Project management toolchain, Scope time cost quality and resource trade-offs

### Community 19 - "Gợi ý dự phòng"
Cohesion: 0.50
Nodes (4): AI Tutor, Static explanation fallback, AI Tutor API endpoints, AI Integration module

### Community 20 - "Quy trình trợ lý"
Cohesion: 0.50
Nodes (3): Analyze and Review Workflows, Discover Workflow, Task Prompt Suite

### Community 21 - "Duyệt thay đổi"
Cohesion: 0.50
Nodes (3): Pull request review and CI expectations, WBS-linked feature branches, Work package Definition of Done

## Knowledge Gaps
- **96 isolated node(s):** `LinguaFlow project constraints`, `Scoring Module`, `Published approved learning content`, `OllamaProvider`, `MockProvider` (+91 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 142 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Architecture Decision Record catalogue` connect `Ôn tập Leitner` to `Kiến trúc ứng dụng`, `Xuất bản học liệu`, `Chấm điểm và ôn tập`, `Bảo vệ đáp án`, `Bộ chuyển đổi LLM`, `Phân tách hai AI`?**
  _High betweenness centrality (0.127) - this node is a cross-community bridge._
- **What connects `LinguaFlow project constraints`, `Scoring Module`, `Published approved learning content` to the rest of the system?**
  _96 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Quyền phụ huynh` be split into smaller, more focused modules?**
  _Cohesion score 0.0761904761904762 - nodes in this community are weakly interconnected._
- **Why does `LinguaFlow Grade 6 Learning System` connect `Học với AI Tutor` to `Ôn tập Leitner`, `Quyền phụ huynh`, `Phạm vi dự án`, `Phiên bản học liệu`?**
  _High betweenness centrality (0.119) - this node is a cross-community bridge._
- **Should `Học với AI Tutor` be split into smaller, more focused modules?**
  _Cohesion score 0.10153846153846154 - nodes in this community are weakly interconnected._
- **Why does `DOC-003 Competitor Analysis` connect `Nghiên cứu đối thủ` to `Học với AI Tutor`, `Giao diện học tập`, `Phạm vi dự án`, `Phiên bản học liệu`?**
  _High betweenness centrality (0.114) - this node is a cross-community bridge._
- **Should `Chính sách công cụ` be split into smaller, more focused modules?**
  _Cohesion score 0.08 - nodes in this community are weakly interconnected._