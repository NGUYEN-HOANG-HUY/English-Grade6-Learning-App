import { BookOpen, ChartNoAxesColumnIncreasing, Link2, LogOut, ShieldCheck, Users } from 'lucide-react'
import { Outlet } from 'react-router'
import { Brand, Button, PageIntro, ProgressBar } from './components'
import { loginPath } from './demo-auth'

// Teacher, parent and admin homes in the Figma style (the Figma Make prototype has the student role only).
// shortcut: sample data, no sign-in check; replace with GET /api/... and a role-checked session when the API is wired (SEC-001).

export function RoleLayout() {
  return <div className="public-shell">
    <a className="skip-link" href="#role-main">Đến nội dung chính</a>
    <header className="public-header">
      <div className="public-wrap public-header-row">
        <Brand />
        <div className="public-header-actions">
          <Button to={loginPath} variant="secondary"><LogOut size={17} aria-hidden="true" /> Đăng xuất</Button>
        </div>
      </div>
    </header>
    <main className="public-main public-wrap role-main" id="role-main" tabIndex={-1}><Outlet /></main>
  </div>
}

function Metrics({ items }) {
  return <div className="home-metric-grid">{items.map(([Icon, tone, name, value, suffix]) =>
    <div className="surface home-metric" key={name}>
      <span className={`tile-icon tile-icon--${tone}`}><Icon size={21} strokeWidth={1.9} aria-hidden="true" /></span>
      <div><span className="stat-label">{name}</span><span className="stat-value">{value}{suffix && <small>{suffix}</small>}</span></div>
    </div>)}</div>
}

function Table({ caption, head, rows }) {
  return <section className="surface role-table">
    <h2>{caption}</h2>
    <table>
      <thead><tr>{head.map(cell => <th key={cell} scope="col">{cell}</th>)}</tr></thead>
      <tbody>{rows.map(row => <tr key={row[0]}>{row.map((cell, i) => i ? <td key={i}>{cell}</td> : <th key={i} scope="row">{cell}</th>)}</tr>)}</tbody>
    </table>
  </section>
}

// Sample learners only: never real student names (project rule).
const classRows = [
  ['Học sinh A', '4/6', '85%', 'Unit 5'],
  ['Học sinh B', '3/6', '72%', 'Unit 4'],
  ['Học sinh C', '5/6', '91%', 'Unit 6'],
  ['Học sinh D', '2/6', '64%', 'Unit 3'],
]

export function TeacherHome() {
  return <>
    <title>Lớp học của tôi · English 6</title>
    <PageIntro kicker="GIÁO VIÊN · LỚP 6A" title="Lớp học của tôi" description="Theo dõi tiến độ cả lớp theo Unit và mở chi tiết từng học sinh." />
    <Metrics items={[[Users, 'blue', 'Học sinh trong lớp', 32], [BookOpen, 'green', 'Unit đã giao', 6, ' / 12'], [ChartNoAxesColumnIncreasing, 'amber', 'Điểm trung bình gần nhất', '78%']]} />
    <Table caption="Tiến độ học sinh (dữ liệu mẫu)" head={['Học sinh', 'Unit hoàn thành', 'Điểm gần nhất', 'Đang học']} rows={classRows} />
  </>
}

export function ParentHome() {
  return <>
    <title>Tiến độ của con · English 6</title>
    <PageIntro kicker="PHỤ HUYNH" title="Tiến độ của con" description="Xem kết quả tổng hợp của con. Bài làm chi tiết chỉ giáo viên và học sinh xem được." />
    <Metrics items={[[BookOpen, 'green', 'Unit đã hoàn thành', 4, ' / 12'], [ChartNoAxesColumnIncreasing, 'blue', 'Điểm gần nhất', '85%']]} />
    <section className="surface role-table">
      <h2>Tiến độ theo tập</h2>
      <p>Tập 1</p><ProgressBar value={67} label="Tiến độ Tập 1" />
      <p>Tập 2</p><ProgressBar value={0} label="Tiến độ Tập 2" />
    </section>
  </>
}

export function AdminHome() {
  return <>
    <title>Quản trị · English 6</title>
    <PageIntro kicker="QUẢN TRỊ VIÊN" title="Quản trị" description="Tổng quan tài khoản, khóa hoặc mở tài khoản và liên kết phụ huynh với học sinh." />
    <Metrics items={[[Users, 'blue', 'Học sinh', 120], [Users, 'green', 'Giáo viên', 6], [Users, 'amber', 'Phụ huynh', 95], [ShieldCheck, 'blue', 'Tài khoản đang khóa', 2]]} />
    <Table caption="Liên kết phụ huynh – học sinh (dữ liệu mẫu)" head={['Phụ huynh', 'Học sinh', 'Trạng thái']}
      rows={[['Phụ huynh A', 'Học sinh A', 'Đã liên kết'], ['Phụ huynh B', 'Học sinh B', 'Chờ xác nhận']]} />
    <p className="role-note"><Link2 size={16} aria-hidden="true" /> Thao tác khóa/mở và liên kết sẽ dùng API quản trị ở bước sau.</p>
  </>
}
