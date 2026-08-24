import { SERVICES } from "../../lib/data"
import { useReveal } from "../../lib/motion"

export default function Services() {
  const root = useReveal<HTMLElement>()

  return (
    <section ref={root} className="bg-paper px-6 py-24 sm:py-32">
      <div className="measure">
        <p data-reveal className="label text-accent">
          What we do
        </p>
        <h2 data-reveal className="h-display h-display-lg mt-6">
          A range of services, one standard
        </h2>
        <p data-reveal className="body-lg mt-8">
          From the first survey stake to the final deficiency walk-through, your project is managed
          with consistency from start to finish. You’ll have a clear point of contact throughout,
          while trades, permits, inspections, scheduling, and site coordination are handled by the
          people who know the project firsthand.
        </p>
        <p data-reveal className="body-lg mt-5">
          The result is a more organized build, fewer moving parts for you to manage, and the same
          standard of quality carried through every stage of the work.
        </p>
      </div>

      <div className="mx-auto mt-20 max-w-[80rem]">
        <dl className="grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s) => (
            <div
              key={s.n}
              data-reveal
              className="border-b border-line px-1 py-9 sm:border-r sm:px-8 sm:last:border-r-0 lg:px-7"
            >
              <span className="label text-body/60">{s.n}</span>
              <dt className="font-display mt-4 text-[1.15rem] font-light tracking-[0.06em] text-ink uppercase">
                {s.title}
              </dt>
              <dd className="mt-4 text-[14px] leading-[1.65] font-light tracking-[0.02em] text-body">
                {s.body}
              </dd>
              <ul className="mt-5 space-y-1.5">
                {s.scope.map((item) => (
                  <li key={item} className="text-[13px] font-light tracking-[0.02em] text-body/75">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
