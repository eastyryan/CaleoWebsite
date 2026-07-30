import { useEffect } from "react"
import SiteHeader from "../components/SiteHeader"
import Footer from "../components/Footer"
import PageHead from "../components/PageHead"
import ContactCTA from "../components/landing/ContactCTA"
import { useSmoothScroll } from "../lib/useSmoothScroll"
import { useReveal } from "../lib/motion"
import { COMPANY, SERVICES, STAGES } from "../lib/data"

export default function ServicesPage() {
  useSmoothScroll()
  const root = useReveal<HTMLDivElement>()

  useEffect(() => {
    document.title = `Services — ${COMPANY.name}`
  }, [])

  return (
    <>
      <SiteHeader current="services" />
      <main className="bg-paper px-6 pt-32 pb-24 sm:pt-40">
        <PageHead
          eyebrow="Services"
          title="From bare ground to handover"
          lead={`Four things, done properly, through ${COMPANY.region}. If your project is not on this list, call anyway — we will tell you straight whether it is a job for us.`}
        />

        <div ref={root} className="mx-auto mt-24 max-w-[80rem]">
          {SERVICES.map((s) => (
            <article
              key={s.n}
              data-reveal
              className="grid gap-8 border-t border-line py-14 lg:grid-cols-[1fr_1.6fr]"
            >
              <div className="flex items-start gap-6">
                <span className="label pt-1.5 text-body/55">{s.n}</span>
                <h2 className="h-display">{s.title}</h2>
              </div>
              <div>
                <p className="body-lg max-w-2xl">{s.body}</p>
                <ul className="mt-8 grid gap-x-10 gap-y-0 sm:grid-cols-2">
                  {s.scope.map((item) => (
                    <li
                      key={item}
                      className="border-b border-line py-3 text-[14px] font-light tracking-[0.02em] text-body"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}

          <section className="border-t border-line pt-20">
            <div className="measure">
              <p data-reveal className="label text-accent">
                The process
              </p>
              <h2 data-reveal className="h-display h-display-lg mt-6">
                How a build runs
              </h2>
              <p data-reveal className="body-lg mt-8">
                The same four stages, in the same order, on every job. You always know which one you
                are in.
              </p>
            </div>

            <ol className="mt-16 grid gap-0 border-t border-line sm:grid-cols-2 lg:grid-cols-4">
              {STAGES.map((s) => (
                <li
                  key={s.id}
                  data-reveal
                  className="border-b border-line px-1 py-9 sm:border-r sm:px-8 sm:last:border-r-0 lg:px-7"
                >
                  <div className="flex items-baseline justify-between">
                    <span className="label text-accent">{s.label}</span>
                    <span className="label text-body/50">{s.n}</span>
                  </div>
                  <h3 className="font-display mt-5 text-[1.15rem] font-light tracking-[0.06em] text-ink uppercase">
                    {s.title}
                  </h3>
                  <p className="mt-4 text-[14px] leading-[1.65] font-light tracking-[0.02em] text-body">
                    {s.body}
                  </p>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <div className="mt-24">
          <ContactCTA />
        </div>
      </main>
      <Footer />
    </>
  )
}
