import { Link, useNavigate, useParams } from 'react-router'
import NotFoundPage from '../../app/NotFoundPage'
import { buttonPrimary, buttonSecondary, card } from '../../components/ui/styles'
import { findUnit } from '../lessons/units'

// Sample question written for the skeleton, not taken from the textbook.
const options = ['am', 'is', 'are']

export default function QuizPage() {
  const unit = findUnit(useParams().id)
  const navigate = useNavigate()
  if (!unit) return <NotFoundPage />
  return (
    <>
      <title>{`Kiểm tra chương ${unit.id} · LinguaFlow`}</title>
      <p className="font-semibold text-brand">Chương {unit.id} · <span lang="en">{unit.title}</span></p>
      <h1 className="text-3xl font-extrabold">Bài kiểm tra</h1>
      <form
        className={`${card} mt-6`}
        onSubmit={(e) => {
          e.preventDefault()
          // ADR-003: only the server scores; the client will send the chosen answer, never isCorrect.
          navigate(`/chuong/${unit.id}/ket-qua`)
        }}
      >
        <fieldset>
          <legend className="font-bold">Câu 1/1 · Chọn từ đúng: <span lang="en">I ___ a student.</span></legend>
          <div className="mt-3 grid gap-2">
            {options.map((o) => (
              <label key={o} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border border-line px-3 has-checked:border-brand has-checked:bg-brand-soft">
                <input type="radio" name="answer" value={o} required />
                <span lang="en">{o}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="mt-5 flex flex-wrap gap-3">
          <button className={buttonPrimary}>Nộp bài</button>
          <Link to={`/chuong/${unit.id}`} className={buttonSecondary}>Quay lại bài học</Link>
        </div>
      </form>
    </>
  )
}
