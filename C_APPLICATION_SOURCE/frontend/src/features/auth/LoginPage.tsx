import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { roleHome, type Role } from '../../app/nav'
import { buttonPrimary, field, label } from '../../components/ui/styles'

const roles: [Role, string][] = [
  ['student', 'Học sinh'],
  ['teacher', 'Giáo viên'],
  ['parent', 'Phụ huynh'],
  ['admin', 'Quản trị viên'],
]

export default function LoginPage() {
  const navigate = useNavigate()
  const [role, setRole] = useState<Role>('student')
  return (
    <>
      <title>Đăng nhập · LinguaFlow</title>
      <h1 className="text-3xl font-extrabold">Đăng nhập</h1>
      <form
        className="mt-6 grid gap-4"
        onSubmit={(e) => {
          e.preventDefault()
          // shortcut: no password check yet; POST /api/login decides the role once the API is wired.
          navigate(roleHome[role])
        }}
      >
        <label className={label}>
          Vai trò
          <select className={field} value={role} onChange={(e) => setRole(e.target.value as Role)}>
            {roles.map(([value, text]) => (
              <option key={value} value={value}>{text}</option>
            ))}
          </select>
        </label>
        <label className={label}>
          Tên đăng nhập
          <input className={field} name="username" autoComplete="username" />
        </label>
        <label className={label}>
          Mật khẩu
          <input className={field} name="password" type="password" autoComplete="current-password" />
        </label>
        <button className={buttonPrimary}>Đăng nhập</button>
      </form>
      <p className="mt-5 text-center">
        Chưa có tài khoản? <Link to="/dang-ky" className="font-semibold text-brand">Đăng ký</Link>
      </p>
    </>
  )
}
