import { Link, useParams } from 'react-router'
import NotFoundPage from '../../app/NotFoundPage'
import { buttonPrimary, buttonSecondary, card } from '../../components/ui/styles'
import { findUnit } from './units'

const sections = [
  ['Từ vựng', 'Danh sách từ mới, nghĩa tiếng Việt và nút nghe phát âm.'],
  ['Ngữ pháp', 'Cấu trúc chính của chương kèm ví dụ ngắn.'],
  ['Bốn kỹ năng', 'Nghe, Nói, Đọc, Viết theo chủ đề của chương.'],
]

export default function LessonPage() {
  const unit = findUnit(useParams().id)
  if (!unit) return <NotFoundPage />
  return (
    <>
      <title>{`Chương ${unit.id} · LinguaFlow`}</title>
      <p className="font-semibold text-brand">Tập {unit.term} · Chương {unit.id}</p>
      <h1 lang="en" className="text-3xl font-extrabold">{unit.title}</h1>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {sections.map(([title, text]) => (
          <section key={title} className={card}>
            <h2 className="text-lg font-bold">{title}</h2>
            <p className="mt-2 text-muted">{text}</p>
          </section>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link to={`/chuong/${unit.id}/kiem-tra`} className={buttonPrimary}>Làm bài kiểm tra</Link>
        <Link to="/" className={buttonSecondary}>Về danh sách chương</Link>
      </div>
    </>
  )
}
