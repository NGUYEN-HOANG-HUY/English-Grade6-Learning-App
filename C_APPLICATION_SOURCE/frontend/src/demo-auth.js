export const dashboardPath = '/hoc'
export const loginPath = '/dang-nhap'
export const registerPath = '/dang-ky'
export const demoPassword = 'English6Demo'
export const demoAccount = { id: 'demo', username: 'demo', name: 'Minh Anh' }
export const normalizeUsername = username => username.trim().toLowerCase()

export function readDemoProfile(value) {
  if (!value || typeof value.id !== 'string' || typeof value.username !== 'string' || typeof value.name !== 'string') return null
  const username = normalizeUsername(value.username)
  if (!value.id || !username || !value.name.trim()) return null
  return { id: value.id, username, name: value.name }
}

export function demoProfiles(saved, session) {
  const profiles = new Map([[demoAccount.username, demoAccount]])
  for (const value of [...(Array.isArray(saved) ? saved : []), session]) {
    const profile = readDemoProfile(value)
    if (profile && profile.id !== demoAccount.id && !profiles.has(profile.username)) profiles.set(profile.username, profile)
  }
  return profiles
}

function validateNewPassword(password, confirmation) {
  const errors = {}
  if (!password.trim()) errors.password = 'Em hãy nhập mật khẩu.'
  else if (password.length < 6) errors.password = 'Mật khẩu cần có ít nhất 6 ký tự.'
  if (!confirmation.trim()) errors.confirmation = 'Em hãy nhập lại mật khẩu.'
  else if (confirmation !== password) errors.confirmation = 'Mật khẩu xác nhận không khớp.'
  return errors
}

export function validateRegistration({ name, username, password, confirmation }, hasAccount) {
  const errors = {}
  const alias = normalizeUsername(username)
  if (!name.trim()) errors.name = 'Em hãy nhập họ và tên.'
  if (!alias) errors.username = 'Em hãy nhập tên đăng nhập.'
  else if (!/^[a-z0-9._-]{3,24}$/.test(alias)) errors.username = 'Dùng 3–24 ký tự: chữ không dấu, số, dấu chấm, gạch ngang hoặc gạch dưới.'
  else if (hasAccount(alias)) errors.username = 'Tên đăng nhập này đã được dùng. Em hãy chọn tên khác.'
  return { ...errors, ...validateNewPassword(password, confirmation) }
}

export function validatePasswordChange({ current, password, confirmation }, expectedPassword) {
  const errors = {}
  if (!current.trim()) errors.current = 'Em hãy nhập mật khẩu hiện tại.'
  else if (current !== expectedPassword) errors.current = 'Mật khẩu hiện tại chưa đúng.'
  return {
    ...errors,
    ...validateNewPassword(password, confirmation),
    ...(password === expectedPassword ? { password: 'Mật khẩu mới phải khác mật khẩu hiện tại.' } : {}),
  }
}

export function validateLogin({ username, password }) {
  const errors = {}
  if (!normalizeUsername(username)) errors.username = 'Em hãy nhập tên đăng nhập.'
  if (!password.trim()) errors.password = 'Em hãy nhập mật khẩu.'
  return errors
}
