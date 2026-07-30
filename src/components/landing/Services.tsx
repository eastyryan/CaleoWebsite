import { Link } from "react-router-dom"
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
          A breadth of services, on one standard
        </h2>
        <p data-reveal className="body-lg mt-8">
          From the first survey stake to the deficiency walk, the same crew and the same point of
          contact carry the job. Trades, permits, inspections, and the schedule they all hang off
          are coordinated by the people who are on the site anyway.
        </p>
        <p data-reveal className="mt-9">
          <Link to="/services" className="link-rule text-[15px]">
            Learn more
          </Link>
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
