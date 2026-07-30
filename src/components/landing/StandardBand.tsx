import { useEffect, useRef } from "react"
import { Link } from "react-router-dom"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { COMPANY, yearsBuilding } from "../../lib/data"

gsap.registerPlugin(ScrollTrigger)

const PILLARS: [string, string][] = [
  ["Owner-run", `${COMPANY.owner} has run every job since ${COMPANY.founded}.`],
  ["One point of contact", "Trades, permits, and schedule all answer to the same number."],
  ["A+ BBB rating", "Held on the Better Business Bureau profile for the company."],
]

export default function StandardBand() {
  const root = useRef<HTMLElement>(null)
  const count = useRef<HTMLSpanElement>(null)
  const years = yearsBuilding()

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const c = { v: 0 }
        gsap.to(c, {
          v: years,
          duration: 1.6,
          ease: "power3.out",
          scrollTrigger: { trigger: root.current, start: "top 62%", once: true },
          onUpdate: () => {
            if (count.current) count.current.textContent = String(Math.round(c.v))
          },
        })
        gsap.fromTo(
          ".sb-bar",
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.3,
            ease: "power3.inOut",
            scrollTrigger: { trigger: root.current, start: "top 62%", once: true },
          },
        )
        gsap.fromTo(
          ".sb-copy",
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.1,
            scrollTrigger: { trigger: root.current, start: "top 68%" },
          },
        )
        // The pillars sit low in the band, so they get their own trigger
        // instead of tailing a long stagger shared with the left column.
        gsap.fromTo(
          ".sb-pillar",
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
            stagger: 0.09,
            scrollTrigger: { trigger: ".sb-pillars", start: "top 88%" },
          },
        )
      })
    }, root)
    return () => ctx.revert()
  }, [years])

  return (
    <section ref={root} className="bg-deep px-6 py-28 text-white sm:px-12 sm:py-36">
      <div className="mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-2">
        <div>
          <p className="sb-copy font-mono text-[12px] tracking-[0.18em] text-white/50 uppercase">
            the standard
          </p>
          <h2 className="sb-copy mt-3 text-4xl leading-[1.02] font-extrabold tracking-tight sm:text-6xl">
            Built once, properly.
          </h2>
          <p className="sb-copy mt-6 max-w-md text-lg leading-relaxed text-white/70">
            A reputation is the slowest thing a builder earns and the fastest thing they lose.
            That is the whole reason the work gets done the way it does here — the framing you
            will never see again gets the same attention as the finish you look at every day.
          </p>
          <div className="sb-copy mt-9 flex flex-wrap items-center gap-x-8 gap-y-3">
            <Link to="/contact" className="cta-brackets text-lg text-white" style={{ color: "white" }}>
              Start a project <span aria-hidden="true">→</span>
            </Link>
            <a
              href={COMPANY.phoneHref}
              className="font-mono text-[13px] text-white/60 transition-colors hover:text-white"
            >
              or call {COMPANY.phone}
            </a>
          </div>
        </div>

        <div>
          <div className="flex items-baseline gap-3 font-mono leading-none font-semibold tracking-tight">
            <span ref={count} className="text-[clamp(5rem,12vw,8.5rem)]">
              {years}
            </span>
            <span className="text-[clamp(1.5rem,3vw,2.25rem)] text-white/35">years</span>
          </div>
          <div className="mt-8 h-2 w-full overflow-hidden rounded-full bg-white/15">
            <div className="sb-bar h-full w-full origin-left bg-accent" />
          </div>
          <p className="mt-3 font-mono text-[13px] text-white/50">
            building since April {COMPANY.founded} · {COMPANY.region}
          </p>

          <dl className="sb-pillars mt-11 divide-y divide-white/10 border-t border-white/10">
            {PILLARS.map(([label, body]) => (
              <div key={label} className="sb-pillar py-5">
                <dt className="font-mono text-[11px] tracking-[0.16em] text-accent uppercase">
                  {label}
                </dt>
                <dd className="mt-1.5 text-white/70">{body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
