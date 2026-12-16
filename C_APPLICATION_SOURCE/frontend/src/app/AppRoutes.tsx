import { Route, Routes } from 'react-router'
import PlannedPage from '../components/ui/PlannedPage'
import LoginPage from '../features/auth/LoginPage'
import RegisterPage from '../features/auth/RegisterPage'
import LessonPage from '../features/lessons/LessonPage'
import QuizPage from '../features/quizzes/QuizPage'
import ResultPage from '../features/quizzes/ResultPage'
import ProgressPage from '../features/student-dashboard/ProgressPage'
import StudentHomePage from '../features/student-dashboard/StudentHomePage'
import Layout, { AuthLayout } from './Layout'
import { adminNav, parentNav, studentNav, teacherNav } from './nav'
import NotFoundPage from './NotFoundPage'

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="dang-nhap" element={<LoginPage />} />
        <Route path="dang-ky" element={<RegisterPage />} />
      </Route>
      <Route element={<Layout nav={studentNav} />}>
        <Route index element={<StudentHomePage />} />
        <Route path="chuong/:id" element={<LessonPage />} />
        <Route path="chuong/:id/kiem-tra" element={<QuizPage />} />
        <Route path="chuong/:id/ket-qua" element={<ResultPage />} />
        <Route path="tien-do" element={<ProgressPage />} />
        <Route
          path="tai-khoan"
          element={<PlannedPage title="Tài khoản" intro="Thông tin tài khoản của em." items={['Đổi tên hiển thị', 'Đổi mật khẩu']} />}
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
      <Route element={<Layout nav={teacherNav} />}>
        <Route
          path="giao-vien"
          element={<PlannedPage title="Lớp học của tôi" intro="Trang chủ của giáo viên." items={['Giao chương cho lớp', 'Tiến độ cả lớp và bản đồ nhiệt', 'Sổ học tập của từng học sinh']} />}
        />
      </Route>
      <Route element={<Layout nav={parentNav} />}>
        <Route
          path="phu-huynh"
          element={<PlannedPage title="Tiến độ của con" intro="Trang chủ của phụ huynh." items={['Số chương con đã hoàn thành', 'Tiến độ theo Tập 1 và Tập 2']} />}
        />
      </Route>
      <Route element={<Layout nav={adminNav} />}>
        <Route
          path="quan-tri"
          element={<PlannedPage title="Quản trị" intro="Trang chủ của quản trị viên." items={['Tổng quan tài khoản', 'Khóa và mở khóa tài khoản', 'Liên kết phụ huynh với học sinh', 'Học liệu và nhật ký hoạt động']} />}
        />
      </Route>
    </Routes>
  )
}
