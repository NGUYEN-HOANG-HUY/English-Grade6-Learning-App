import { Link, useParams } from 'react-router'
import NotFoundPage from '../../app/NotFoundPage'
import { buttonPrimary, buttonSecondary, card } from '../../components/ui/styles'
import { findUnit, units } from '../lessons/units'

export default function ResultPage() {
  const unit = findUnit(useParams().id)
  if (!unit) return <NotFoundPage />
  const next = units.find((u) => u.id === unit.id + 1)
  return (
    <>
      <title>{`Kết quả chương ${unit.id} · LinguaFlow`}</title>
      <p className="font-semibold text-brand">Chương {unit.id} · <span lang="en">{unit.title}</span></p>
      <h1 className="text-3xl font-extrabold">Đã nộp bài</h1>
      <div className={`${card} mt-6`}>
        {/* ADR-003: the score comes from the server once the API is wired; never computed here. */}
        <p>Điểm và lời giải thích sẽ hiện ở đây khi hệ thống chấm xong bài của em.</p>
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        {next && <Link to={`/chuong/${next.id}`} className={buttonPrimary}>Chương tiếp theo</Link>}
        <Link to={`/chuong/${unit.id}/kiem-tra`} className={buttonSecondary}>Làm lại</Link>
        <Link to="/" className={buttonSecondary}>Về trang chủ</Link>
      </div>
    </>
  )
}
