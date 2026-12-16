import { Link } from 'react-router'

export default function Logo({ to }: { to: string }) {
  return (
    <Link to={to} className="flex min-h-11 items-center gap-2 text-2xl font-extrabold tracking-tight text-ink no-underline" aria-label="LinguaFlow – về trang chủ">
      <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
        <rect width="36" height="36" rx="11" fill="#1d4ed8" />
        <path d="M6 10q7 0 11 4v14q-5-4-11-4zm13 4q5-4 11-4v14q-6 0-11 4z" fill="#fff" />
        <circle cx="18" cy="8" r="3" fill="#f59e0b" />
      </svg>
      <span>
        Lingua<span className="text-brand">Flow</span>
      </span>
    </Link>
  )
}
