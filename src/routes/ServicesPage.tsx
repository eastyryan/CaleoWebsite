import { useEffect } from "react"
import { Link } from "react-router-dom"
import SiteHeader from "../components/SiteHeader"
import Footer from "../components/Footer"
import FinalCTA from "../components/landing/FinalCTA"
import { useSmoothScroll } from "../lib/useSmoothScroll"
import { COMPANY, SERVICES, STAGES } from "../lib/data"

export default function ServicesPage() {
  useSmoothScroll()

  useEffect(() => {
    document.title = `Services — ${COMPANY.name}`
  }, [])

  return (
    <>
      <SiteHeader current="services" />
      <main className="bg-paper px-6 pt-28 pb-24 sm:px-12 sm:pt-36">
        <div className="mx-auto max-w-6xl">
          <p className="cl-fade-up font-mono text-[12px] tracking-[0.18em] text-ink-soft uppercase">
            services
          </p>
          <h1
            className="cl-fade-up mt-3 max-w-[16ch] text-4xl leading-[1.02] font-extrabold tracking-tight sm:text-6xl"
            style={{ animationDelay: "0.06s" }}
          >
            From bare ground to handover.
          </h1>
          <p
            className="cl-fade-up mt-5 max-w-[56ch] text-lg leading-relaxed text-ink-soft"
            style={{ animationDelay: "0.12s" }}
          >
            Four things, done properly, through {COMPANY.region}. If your project is not on this
            list, call anyway — we will tell you straight whether it is a job for us.
          </p>

          <div className="mt-16 divide-y divide-line border-y border-line">
            {SERVICES.map((s) => (
              <article key={s.n} className="grid gap-8 py-12 lg:grid-cols-[1fr_1.3fr]">
                <div className="flex items-start gap-5">
                  <span className="font-mono text-[13px] text-ink-soft">{s.n}</span>
                  <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{s.title}</h2>
                </div>
                <div>
                  <p className="max-w-xl text-lg leading-relaxed text-ink-soft">{s.body}</p>
                  <ul className="mt-7 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                    {s.scope.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 border-b border-line pb-3 font-mono text-[13px]"
                      >
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          <section className="mt-24">
            <h2 className="max-w-2xl text-3xl leading-[1.04] font-extrabold tracking-tight sm:text-5xl">
              How a build runs.
            </h2>
            <p className="mt-4 max-w-lg leading-relaxed text-ink-soft">
              The same four stages, in the same order, on every job. You always know which one
              you are in.
            </p>
            <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {STAGES.map((s) => (
                <li key={s.id}>
                  <div className="h-px w-full bg-line" />
                  <div className="pt-6">
                    <div className="flex items-baseline justify-between">
                      <span className="font-mono text-[12px] tracking-[0.16em] text-accent uppercase">
                        {s.label}
                      </span>
                      <span className="font-mono text-[13px] text-ink-soft">{s.n}</span>
                    </div>
                    <h3 className="mt-4 text-xl font-bold tracking-tight">{s.title}</h3>
                    <p className="mt-2.5 leading-relaxed text-ink-soft">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <div className="mt-20">
            <Link to="/projects" className="cta-underline text-xl sm:text-2xl">
              See what that looks like finished
            </Link>
          </div>
        </div>
      </main>
      <FinalCTA />
      <Footer />
    </>
  )
}
