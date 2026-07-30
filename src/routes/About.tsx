import { useEffect } from "react"
import SiteHeader from "../components/SiteHeader"
import Footer from "../components/Footer"
import FinalCTA from "../components/landing/FinalCTA"
import { useSmoothScroll } from "../lib/useSmoothScroll"
import { COMPANY, yearsBuilding } from "../lib/data"

const FACTS: [string, string][] = [
  ["Legal name", COMPANY.legalName],
  ["Established", `April 11, ${COMPANY.founded}`],
  ["Owner", COMPANY.owner],
  ["Based", COMPANY.base],
  ["Service area", COMPANY.region],
  ["Years building", `${yearsBuilding()}`],
]

export default function About() {
  useSmoothScroll()

  useEffect(() => {
    document.title = `About — ${COMPANY.name}`
  }, [])

  return (
    <>
      <SiteHeader current="about" />
      <main className="bg-paper pt-28 pb-24 sm:pt-36">
        <div className="mx-auto max-w-6xl px-6 sm:px-12">
          <p className="cl-fade-up font-mono text-[12px] tracking-[0.18em] text-ink-soft uppercase">
            about
          </p>
          <h1
            className="cl-fade-up mt-3 max-w-[18ch] text-4xl leading-[1.02] font-extrabold tracking-tight sm:text-6xl"
            style={{ animationDelay: "0.06s" }}
          >
            A reputation is built. Slowly.
          </h1>

          <div className="mt-14 grid gap-14 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
            <div className="cl-fade-up" style={{ animationDelay: "0.12s" }}>
              <p className="max-w-2xl text-[clamp(1.35rem,2.6vw,1.9rem)] leading-[1.35] font-semibold tracking-tight text-balance">
                {COMPANY.legalName} has been building in British Columbia's interior since April{" "}
                {COMPANY.founded}, owner-run by {COMPANY.owner}.
              </p>
              <div className="mt-8 max-w-xl space-y-5 text-lg leading-relaxed text-ink-soft">
                <p>
                  The work is residential: ground-up custom homes, additions that have to read as
                  though they were always there, and renovations that take a house apart and put
                  it back together better. Some of it sits on the lakeshore in the Okanagan with a
                  wall of glass facing the water. Some of it is a foundation in a field outside
                  Merritt with a ridge behind it. It gets built the same way either way.
                </p>
                <p>
                  In a region this size there is no hiding behind a brand. Your last job is your
                  next lead, the trades talk to each other, and everybody knows who finishes and
                  who does not. That is the whole reason the standard is what it is — not because
                  it is written on a wall somewhere, but because it is the only thing that keeps
                  the phone ringing.
                </p>
                <p>
                  Practically, that means one point of contact from the first site walk through to
                  the deficiency list, trades who have worked together on enough jobs to know each
                  other's sequence, and the framing you will never see again getting the same
                  attention as the finish you look at every day.
                </p>
              </div>
            </div>

            <aside className="cl-fade-up h-fit" style={{ animationDelay: "0.2s" }}>
              <dl className="divide-y divide-line border-t border-line">
                {FACTS.map(([label, value]) => (
                  <div key={label} className="flex items-baseline justify-between gap-6 py-4">
                    <dt className="font-mono text-[11px] tracking-[0.16em] text-ink-soft uppercase">
                      {label}
                    </dt>
                    <dd className="text-right font-semibold tracking-tight">{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8 rounded-3xl bg-tint p-7">
                <p className="font-mono text-[11px] tracking-[0.16em] text-ink-soft uppercase">
                  Reach us
                </p>
                <div className="mt-4 flex flex-col gap-2 font-mono text-[14px]">
                  <a href={COMPANY.phoneHref} className="transition-colors hover:text-accent">
                    {COMPANY.phone}
                  </a>
                  <a href={COMPANY.phoneAltHref} className="transition-colors hover:text-accent">
                    {COMPANY.phoneAlt}
                  </a>
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="break-all transition-colors hover:text-accent"
                  >
                    {COMPANY.email}
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>

        <figure className="mt-20 sm:mt-28">
          <img
            src="/assets/framing-valley.webp"
            alt="Poured concrete foundation walls with the first interior stud walls being framed, looking out over green fields to a forested ridge"
            loading="lazy"
            className="h-[46vh] w-full object-cover sm:h-[62vh]"
          />
          <figcaption className="mx-auto max-w-6xl px-6 pt-4 font-mono text-[12px] text-ink-soft sm:px-12">
            Foundation stripped and partitions going up — the stage that decides everything after it.
          </figcaption>
        </figure>
      </main>
      <FinalCTA />
      <Footer />
    </>
  )
}
