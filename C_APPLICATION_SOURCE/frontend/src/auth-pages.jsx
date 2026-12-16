import { useState } from 'react'
import { ArrowRight, Eye, EyeOff, FlaskConical, LockKeyhole, Sparkles, UserRound } from 'lucide-react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router'
import { Alert, Button, ConfirmationModal, InputField } from './components'
import { dashboardPath, demoAccount, demoPassword, loginPath, registerPath, validateLogin, validateRegistration } from './demo-auth'
import { useDemoSession } from './session'
import { resetDemoData } from './student-data'

const mockNote = 'Đây là bản thử nghiệm. Hãy dùng tên mẫu và không nhập mật khẩu thật; mật khẩu không được lưu trên thiết bị.'

function AuthLayout({ registration = false, children }) {
  return <div className="auth-wrap public-wrap"><div className="auth-grid">
    <aside className="auth-illustration">
      <div className="auth-illustration-copy">
        <span className="welcome-pill"><Sparkles size={14} /> GLOBAL SUCCESS 6</span>
        <p>Từng bước nhỏ,<br />mỗi ngày tiến bộ.</p>
        <small>Góc tự học tiếng Anh dành cho học sinh lớp 6.</small>
      </div>
      <img src="/study-welcome.webp" alt="" width="1000" height="750" />
    </aside>
    <section className="surface auth-card" aria-labelledby="auth-title">
      <h1 id="auth-title">{registration ? 'Tạo tài khoản' : 'Đăng nhập'}</h1>
      <p className="auth-subtitle">{registration ? 'Bắt đầu lộ trình học tiếng Anh của riêng em.' : 'Chào mừng em trở lại góc học tập!'}</p>
      {children}
      <p className="auth-switch">{registration ? 'Em đã có tài khoản?' : 'Em chưa có tài khoản?'}{' '}
        <Link to={registration ? loginPath : registerPath}>{registration ? 'Đăng nhập' : 'Đăng ký'}</Link>
      </p>
    </section>
  </div></div>
}

export function PasswordField({ label, id, ...props }) {
  const [visible, setVisible] = useState(false)
  const Icon = visible ? EyeOff : Eye
  return <InputField id={id} label={label} type={visible ? 'text' : 'password'} icon={LockKeyhole} required {...props}
    trailing={<button type="button" className="icon-button password-toggle" aria-label={`${visible ? 'Ẩn' : 'Hiện'} ${label.toLocaleLowerCase('vi')}`}
      aria-controls={id} aria-pressed={visible} onClick={() => setVisible(!visible)}><Icon size={18} aria-hidden="true" /></button>} />
}

export function focusError(prefix, errors) {
  const first = Object.keys(errors)[0]
  if (first) requestAnimationFrame(() => document.getElementById(`${prefix}-${first}`)?.focus())
}

export function Login() {
  const { session, loginDemo, openSampleAccount } = useDemoSession()
  const navigate = useNavigate()
  const { state } = useLocation()
  const [values, setValues] = useState({ username: state?.registeredUsername ?? '', password: '' })
  const [errors, setErrors] = useState({})
  const [wrongAccount, setWrongAccount] = useState(false)
  const [resetOpen, setResetOpen] = useState(false)
  const [resetStatus, setResetStatus] = useState(null)
  if (session) return <Navigate to={dashboardPath} replace />

  function update(event) {
    const { name, value } = event.target
    setValues(current => ({ ...current, [name]: value }))
    setErrors(current => ({ ...current, [name]: '' }))
    setWrongAccount(false)
  }
  function submit(event) {
    event.preventDefault()
    const next = validateLogin(values)
    setErrors(next)
    if (Object.keys(next).length) return focusError('login', next)
    if (!loginDemo(values.username, values.password)) return setWrongAccount(true)
    navigate(dashboardPath, { replace: true })
  }

  function resetDemo() {
    let reset = false
    try { reset = resetDemoData(globalThis.localStorage) } catch { /* Storage is disabled. */ }
    setResetStatus(reset)
    setResetOpen(false)
  }

  return <AuthLayout>
    {state?.signInRequired && <p className="auth-required" role="status">Em cần đăng nhập để mở góc học tập.</p>}
    {state?.registeredUsername && <Alert>Đã tạo tài khoản. Đăng nhập để bắt đầu học.</Alert>}
    <form className="auth-form" noValidate onSubmit={submit}>
      <InputField id="login-username" name="username" label="Tên đăng nhập" icon={UserRound} placeholder="Nhập tên đăng nhập" autoComplete="off" autoCapitalize="none" spellCheck={false}
        required maxLength={24} value={values.username} onChange={update} error={errors.username} />
      <PasswordField id="login-password" name="password" label="Mật khẩu" placeholder="Nhập mật khẩu thử nghiệm" autoComplete="off" maxLength={72}
        value={values.password} onChange={update} error={errors.password} />
      {wrongAccount && <Alert type="error">Tên đăng nhập hoặc mật khẩu chưa đúng. Em có thể thử tài khoản mẫu bên dưới.</Alert>}
      <Button type="submit">Đăng nhập <ArrowRight size={18} /></Button>
    </form>
    <div className="demo-box">
      <div className="demo-box-title"><span className="tile-icon tile-icon--blue"><FlaskConical size={17} /></span><div><strong>Tài khoản dùng thử</strong>
        <p>Tên: <code>{demoAccount.username}</code> <span aria-hidden="true">·</span> Mật khẩu mặc định: <code>{demoPassword}</code></p></div></div>
      <p>Khám phá Unit đã hoàn thành, Unit đang học, bài còn khóa và Review đã mở.</p>
      <p>Xem thử vai trò khác (dữ liệu mẫu):</p>
      <div className="demo-box-actions">
        <Button variant="secondary" to="/giao-vien">Giáo viên</Button>
        <Button variant="secondary" to="/phu-huynh">Phụ huynh</Button>
        <Button variant="secondary" to="/quan-tri">Quản trị viên</Button>
      </div>
      <div className="demo-box-actions">
        <Button variant="secondary" onClick={() => { openSampleAccount(); navigate(dashboardPath, { replace: true }) }}>Dùng tài khoản mẫu</Button>
        <Button variant="secondary" onClick={() => setResetOpen(true)}>Đặt lại dữ liệu mẫu</Button>
      </div>
      {resetStatus !== null && <Alert type={resetStatus ? 'success' : 'error'}>{resetStatus ? 'Đã đặt lại dữ liệu mẫu. Dùng tài khoản mẫu để xem tiến độ ban đầu.' : 'Không thể đặt lại dữ liệu vì trình duyệt không cho phép lưu trữ.'}</Alert>}
    </div>
    <p className="auth-note">{mockNote} Sau khi tải lại trang, đăng nhập bằng tên đã đăng ký và mật khẩu mẫu <code>{demoPassword}</code>. Nút dùng thử đặt lại mật khẩu của tài khoản mẫu. <Link to={registerPath}>Tạo hồ sơ mới để bắt đầu từ 0.</Link></p>
    {resetOpen && <ConfirmationModal title="Đặt lại dữ liệu mẫu?" description="Tiến độ, bài đã nộp, bản nháp và từ đã lưu của tài khoản mẫu sẽ trở về trạng thái ban đầu. Hồ sơ học sinh khác không thay đổi."
      confirmLabel="Đặt lại dữ liệu mẫu" onCancel={() => setResetOpen(false)} onConfirm={resetDemo} />}
  </AuthLayout>
}

export function Registration() {
  const { session, hasAccount, registerDemo } = useDemoSession()
  const navigate = useNavigate()
  const [values, setValues] = useState({ name: '', username: '', password: '', confirmation: '' })
  const [errors, setErrors] = useState({})
  if (session) return <Navigate to={dashboardPath} replace />

  function update(event) {
    const { name, value } = event.target
    setValues(current => ({ ...current, [name]: value }))
    setErrors(current => ({ ...current, [name]: '', ...(name === 'password' ? { confirmation: '' } : {}) }))
  }
  function submit(event) {
    event.preventDefault()
    const next = validateRegistration(values, hasAccount)
    setErrors(next)
    if (Object.keys(next).length) return focusError('register', next)
    const registeredUsername = registerDemo(values.name, values.username, values.password)
    navigate(loginPath, { replace: true, state: { registeredUsername } })
  }

  return <AuthLayout registration>
    <p className="auth-note">{mockNote}</p>
    <form className="auth-form" noValidate onSubmit={submit}>
      <InputField id="register-name" name="name" label="Họ và tên" icon={UserRound} placeholder="Ví dụ: Nguyễn Minh Anh" autoComplete="off"
        required maxLength={36} value={values.name} onChange={update} error={errors.name} />
      <InputField id="register-username" name="username" label="Tên đăng nhập" icon={UserRound} placeholder="Ví dụ: minhanh6" autoComplete="off" autoCapitalize="none" spellCheck={false}
        required maxLength={24} value={values.username} onChange={update} error={errors.username} />
      <PasswordField id="register-password" name="password" label="Mật khẩu" placeholder="Ít nhất 6 ký tự" autoComplete="new-password" maxLength={72}
        value={values.password} onChange={update} error={errors.password} />
      <PasswordField id="register-confirmation" name="confirmation" label="Xác nhận mật khẩu" placeholder="Nhập lại mật khẩu" autoComplete="new-password" maxLength={72}
        value={values.confirmation} onChange={update} error={errors.confirmation} />
      <Button type="submit">Đăng ký <ArrowRight size={18} /></Button>
    </form>
    <p className="auth-note">Mật khẩu em chọn chỉ dùng trong tab này. Sau khi tải lại trang, dùng tên đã đăng ký và mật khẩu mẫu <code>{demoPassword}</code>.</p>
  </AuthLayout>
}
