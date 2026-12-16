import { card } from './styles'

// A main page whose content comes in a later task: title plus what it will show.
export default function PlannedPage({ title, intro, items }: { title: string; intro: string; items: string[] }) {
  return (
    <>
      <title>{`${title} · LinguaFlow`}</title>
      <h1 className="text-3xl font-extrabold">{title}</h1>
      <p className="mt-2 text-muted">{intro}</p>
      <section className={`${card} mt-6`} aria-labelledby="se-co">
        <h2 id="se-co" className="text-lg font-bold">Trang này sẽ có</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
    </>
  )
}
