import { Link } from 'react-router'
import { units } from '../lessons/units'

export default function StudentHomePage() {
  return (
    <>
      <title>Trang chủ · LinguaFlow</title>
      <h1 className="text-3xl font-extrabold">Chào em!</h1>
      <p className="mt-2 text-muted">Chọn một chương để học. Học xong bài kiểm tra cuối chương là hoàn thành chương.</p>
      {[1, 2].map((term) => (
        <section key={term} className="mt-8" aria-labelledby={`tap-${term}`}>
          <h2 id={`tap-${term}`} className="text-xl font-bold">Tập {term}</h2>
          <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {units.filter((u) => u.term === term).map((u) => (
              <li key={u.id}>
                <Link
                  to={`/chuong/${u.id}`}
                  className="flex min-h-24 h-full flex-col justify-between rounded-2xl border border-line bg-white p-4 text-ink no-underline hover:border-brand"
                >
                  <span className="font-semibold text-brand">Chương {u.id}</span>
                  <span lang="en" className="font-bold">{u.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  )
}
