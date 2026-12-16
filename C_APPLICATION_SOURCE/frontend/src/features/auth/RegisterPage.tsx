import { Link, useNavigate } from 'react-router'
import { buttonPrimary, field, label } from '../../components/ui/styles'

export default function RegisterPage() {
  const navigate = useNavigate()
  return (
    <>
      <title>Đăng ký · LinguaFlow</title>
      <h1 className="text-3xl font-extrabold">Đăng ký</h1>
      <p className="mt-2 text-muted">Tạo tài khoản học sinh lớp 6.</p>
      <form
        className="mt-6 grid gap-4"
        onSubmit={(e) => {
          e.preventDefault()
          // shortcut: nothing is saved yet; the account API comes with the backend task.
          navigate('/dang-nhap')
        }}
      >
        <label className={label}>
          Họ và tên
          <input className={field} name="name" autoComplete="name" />
        </label>
        <label className={label}>
          Lớp
          <input className={field} name="class" placeholder="Ví dụ: 6A1" />
        </label>
        <label className={label}>
          Tên đăng nhập
          <input className={field} name="username" autoComplete="username" />
        </label>
        <label className={label}>
          Mật khẩu
          <input className={field} name="password" type="password" autoComplete="new-password" />
        </label>
        <button className={buttonPrimary}>Tạo tài khoản</button>
      </form>
      <p className="mt-5 text-center">
        Đã có tài khoản? <Link to="/dang-nhap" className="font-semibold text-brand">Đăng nhập</Link>
      </p>
    </>
  )
}
