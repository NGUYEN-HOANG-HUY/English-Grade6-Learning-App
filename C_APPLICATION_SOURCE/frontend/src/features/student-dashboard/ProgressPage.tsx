import { card } from '../../components/ui/styles'

export default function ProgressPage() {
  return (
    <>
      <title>Tiến độ · LinguaFlow</title>
      <h1 className="text-3xl font-extrabold">Tiến độ của em</h1>
      <div className={`${card} mt-6`}>
        <p>Khi em học, trang này sẽ hiện số chương em đã xong và điểm các bài kiểm tra.</p>
        <progress className="mt-4 h-3 w-full accent-brand" value={0} max={16} aria-label="Chương đã hoàn thành: 0 trên 16" />
        <p className="mt-2 text-muted">0/16 chương (chưa có dữ liệu)</p>
      </div>
    </>
  )
}
