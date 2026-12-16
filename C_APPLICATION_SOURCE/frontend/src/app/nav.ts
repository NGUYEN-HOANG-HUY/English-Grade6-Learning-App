export type NavItem = { to: string; label: string }

// shortcut: one menu per role picked by route group, until login tells the app the real role.
export const studentNav: NavItem[] = [
  { to: '/', label: 'Trang chủ' },
  { to: '/tien-do', label: 'Tiến độ' },
  { to: '/tai-khoan', label: 'Tài khoản' },
]
export const teacherNav: NavItem[] = [{ to: '/giao-vien', label: 'Lớp học' }]
export const parentNav: NavItem[] = [{ to: '/phu-huynh', label: 'Tiến độ của con' }]
export const adminNav: NavItem[] = [{ to: '/quan-tri', label: 'Quản trị' }]

export const roleHome = { student: '/', teacher: '/giao-vien', parent: '/phu-huynh', admin: '/quan-tri' } as const
export type Role = keyof typeof roleHome
