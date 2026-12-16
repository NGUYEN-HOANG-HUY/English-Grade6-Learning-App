# LinguaFlow v0.4 — Chạy walking skeleton nội bộ

Mục đích là kiểm tra luồng tối thiểu trên máy phát triển. Dữ liệu đều là dữ liệu giả.

Đây là hướng dẫn skeleton lịch sử. Bản dùng chung hiện tại chạy bằng `npm start`
từ thư mục gốc hoặc Nhom2_QLDACNTT và mở cổng 4100. Không dùng skeleton để thay thế
bản chung khi demo đăng nhập và chấm bài. Tiến độ JSON skeleton được giữ riêng.

## AI service

```powershell
Set-Location "D:\English-Grade6-Learning-App\C_APPLICATION_SOURCE\ai-service"
uvicorn app.main:app --reload --port 8000
```

## Backend và prototype

Mở terminal thứ hai:

```powershell
Set-Location "D:\English-Grade6-Learning-App\C_APPLICATION_SOURCE\backend"
npm run legacy:dev
```

Mở `http://127.0.0.1:4000/` để xem prototype. Kiểm tra health:

```powershell
Invoke-RestMethod http://127.0.0.1:4000/api/v1/health
Invoke-RestMethod http://127.0.0.1:4000/api/v1/curriculum/terms
Invoke-RestMethod -Headers @{ 'x-demo-student-id' = 'student-001' } `
  'http://127.0.0.1:4000/api/v1/students/student-001/progress?termCode=SEMESTER_1'
Invoke-RestMethod -Headers @{ 'x-demo-parent-link' = 'ACTIVE' } `
  http://127.0.0.1:4000/api/v1/parent/children/student-001/progress
```

Đây là skeleton dùng mock data. Chưa có authentication thật, Prisma migration, scoring chính thức
hoặc dữ liệu production.

Tiến độ demo được lưu nguyên tử trong `C_APPLICATION_SOURCE/backend/data/student-unit-progress.json`
và tồn tại qua lần khởi động lại backend. File này được Git bỏ qua. PostgreSQL/Prisma vẫn là bước
tiếp theo trước khi dùng dữ liệu thật.
