import { afterEach, describe, expect, it } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import AppRoutes from './AppRoutes'
import { adminNav, parentNav, roleHome, studentNav, teacherNav } from './nav'

afterEach(cleanup)

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  )
const h1 = () => screen.getByRole('heading', { level: 1 }).textContent

describe('main pages', () => {
  it.each([
    ['/dang-nhap', 'Đăng nhập'],
    ['/dang-ky', 'Đăng ký'],
    ['/', 'Chào em!'],
    ['/chuong/1', 'My New School'],
    ['/chuong/16/kiem-tra', 'Bài kiểm tra'],
    ['/chuong/2/ket-qua', 'Đã nộp bài'],
    ['/tien-do', 'Tiến độ của em'],
    ['/tai-khoan', 'Tài khoản'],
    ['/giao-vien', 'Lớp học của tôi'],
    ['/phu-huynh', 'Tiến độ của con'],
    ['/quan-tri', 'Quản trị'],
  ])('%s shows "%s"', (path, heading) => {
    renderAt(path)
    expect(h1()).toBe(heading)
  })

  it.each(['/khong-co', '/chuong/0', '/chuong/17', '/chuong/abc/kiem-tra', '/chuong/1.5/ket-qua'])('%s shows the 404 page', (path) => {
    renderAt(path)
    expect(h1()).toBe('Không tìm thấy trang')
  })

  it('every menu link and role home opens a real page', () => {
    const paths = [...studentNav, ...teacherNav, ...parentNav, ...adminNav].map((n) => n.to).concat(Object.values(roleHome))
    for (const path of paths) {
      renderAt(path)
      expect(h1(), path).not.toBe('Không tìm thấy trang')
      cleanup()
    }
  })
})

describe('navigation', () => {
  it('student flow: home → chapter → quiz → result → next chapter', () => {
    renderAt('/')
    fireEvent.click(screen.getByRole('link', { name: /Chương 1\s*My New School/ }))
    expect(h1()).toBe('My New School')
    fireEvent.click(screen.getByRole('link', { name: 'Làm bài kiểm tra' }))
    expect(h1()).toBe('Bài kiểm tra')
    fireEvent.click(screen.getByRole('radio', { name: 'am' }))
    fireEvent.click(screen.getByRole('button', { name: 'Nộp bài' }))
    expect(h1()).toBe('Đã nộp bài')
    fireEvent.click(screen.getByRole('link', { name: 'Chương tiếp theo' }))
    expect(h1()).toBe('My House')
  })

  it('the last chapter has no "next chapter" link', () => {
    renderAt('/chuong/16/ket-qua')
    expect(screen.queryByRole('link', { name: 'Chương tiếp theo' })).toBeNull()
  })

  it('login sends each role to its home page', () => {
    const homes: [string, string][] = [['student', 'Chào em!'], ['teacher', 'Lớp học của tôi'], ['parent', 'Tiến độ của con'], ['admin', 'Quản trị']]
    for (const [role, heading] of homes) {
      renderAt('/dang-nhap')
      fireEvent.change(screen.getByRole('combobox', { name: 'Vai trò' }), { target: { value: role } })
      fireEvent.click(screen.getByRole('button', { name: 'Đăng nhập' }))
      expect(h1()).toBe(heading)
      cleanup()
    }
  })

  it('register goes back to login, and login links to register', () => {
    renderAt('/dang-ky')
    fireEvent.click(screen.getByRole('button', { name: 'Tạo tài khoản' }))
    expect(h1()).toBe('Đăng nhập')
    fireEvent.click(screen.getByRole('link', { name: 'Đăng ký' }))
    expect(h1()).toBe('Đăng ký')
  })

  it('menu marks the current page and the logo goes home', () => {
    renderAt('/tien-do')
    expect(screen.getByRole('link', { name: 'Tiến độ' }).getAttribute('aria-current')).toBe('page')
    expect(screen.getByRole('link', { name: 'Trang chủ' }).getAttribute('aria-current')).toBeNull()
    fireEvent.click(screen.getByRole('link', { name: 'LinguaFlow – về trang chủ' }))
    expect(h1()).toBe('Chào em!')
  })

  it('logout returns to the login page', () => {
    renderAt('/giao-vien')
    fireEvent.click(screen.getByRole('link', { name: 'Đăng xuất' }))
    expect(h1()).toBe('Đăng nhập')
  })
})

describe('accessibility', () => {
  it('focus moves to the new page after navigation, also across layouts, but not on first load', () => {
    renderAt('/dang-nhap')
    expect(document.activeElement).toBe(document.body)
    fireEvent.click(screen.getByRole('button', { name: 'Đăng nhập' }))
    expect(document.activeElement).toBe(screen.getByRole('main'))
    fireEvent.click(screen.getByRole('link', { name: 'Tiến độ' }))
    expect(document.activeElement).toBe(screen.getByRole('main'))
  })

  it('English text is marked lang="en" so screen readers pronounce it in English', () => {
    renderAt('/chuong/1/kiem-tra')
    expect(screen.getByText('My New School').getAttribute('lang')).toBe('en')
    expect(screen.getByText('I ___ a student.').getAttribute('lang')).toBe('en')
    expect(screen.getByText('am').getAttribute('lang')).toBe('en')
  })
})
