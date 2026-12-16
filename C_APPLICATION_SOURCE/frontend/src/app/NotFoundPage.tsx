import { Link } from 'react-router'
import { buttonPrimary } from '../components/ui/styles'

export default function NotFoundPage() {
  return (
    <div className="mx-auto max-w-lg py-16 text-center">
      <title>Không tìm thấy trang · LinguaFlow</title>
      <h1 className="text-3xl font-extrabold">Không tìm thấy trang</h1>
      <p className="mt-3 text-muted">Đường dẫn này không có trong LinguaFlow.</p>
      <Link to="/" className={`${buttonPrimary} mt-6`}>Về trang chủ</Link>
    </div>
  )
}
