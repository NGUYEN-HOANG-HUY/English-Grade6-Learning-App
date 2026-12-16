import { useEffect, useRef } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigationType } from 'react-router'
import Logo from './Logo'
import type { NavItem } from './nav'

const draftNote = 'Bản dùng thử: chưa lưu bài làm, nội dung chỉ để minh họa.'

function useFocusOnNavigate() {
  const main = useRef<HTMLElement>(null)
  const { pathname } = useLocation()
  const type = useNavigationType()
  useEffect(() => {
    // After a link or form moves to a new page (also across layouts), focus it so screen readers announce it.
    // POP = first load or browser back/forward: leave focus to the browser.
    if (type !== 'POP') main.current?.focus()
  }, [pathname, type])
  return main
}

export default function Layout({ nav }: { nav: NavItem[] }) {
  const main = useFocusOnNavigate()
  return (
    <div className="min-h-screen bg-brand-soft">
      <a href="#noi-dung" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:rounded-lg focus:bg-white focus:p-3">
        Bỏ qua menu
      </a>
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-2">
          <Logo to={nav[0].to} />
          <nav aria-label="Menu chính" className="flex flex-wrap items-center gap-1">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end
                className={({ isActive }) =>
                  `flex min-h-11 items-center rounded-xl px-3 font-semibold no-underline ${isActive ? 'bg-brand text-white' : 'text-brand-dark hover:bg-brand-soft'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link to="/dang-nhap" className="flex min-h-11 items-center rounded-xl px-3 font-semibold text-muted no-underline hover:bg-brand-soft">
              Đăng xuất
            </Link>
          </nav>
        </div>
      </header>
      <p className="bg-brand-dark px-4 py-1 text-center text-white">{draftNote}</p>
      <main id="noi-dung" ref={main} tabIndex={-1} className="mx-auto max-w-5xl px-4 py-8 outline-none">
        <Outlet />
      </main>
    </div>
  )
}

export function AuthLayout() {
  const main = useFocusOnNavigate()
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-brand-soft px-4 py-10">
      <Logo to="/dang-nhap" />
      <main ref={main} tabIndex={-1} className="w-full max-w-md rounded-2xl border border-line bg-white p-6 shadow-sm outline-none">
        <Outlet />
      </main>
      <p className="max-w-md text-center text-muted">{draftNote}</p>
    </div>
  )
}
