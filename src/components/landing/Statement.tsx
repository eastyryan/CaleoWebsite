import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { COMPANY, yearsBuilding } from "../../lib/data"

gsap.registerPlugin(ScrollTrigger)

const FACTS: [string, string][] = [
  ["Established", `April ${COMPANY.founded}`],
  ["Owner", COMPANY.owner],
  ["Based", COMPANY.base],
  ["Building", `${yearsBuilding()} years`],
]

export default function Statement() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".st-line",
          { opacity: 0.12, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.1,
            scrollTrigger: { trigger: root.current, start: "top 74%" },
          },
        )
        gsap.fromTo(
          ".st-fact",
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
            stagger: 0.08,
            scrollTrigger: { trigger: root.current, start: "top 60%" },
          },
        )
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} className="bg-paper px-6 py-28 sm:px-12 sm:py-36">
      <div className="mx-auto max-w-6xl">
        <p className="st-line font-mono text-[12px] tracking-[0.18em] text-ink-soft uppercase">
          who we are
        </p>
        <div className="mt-8 grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <div>
            <p className="st-line max-w-3xl text-[clamp(1.5rem,3.2vw,2.6rem)] leading-[1.25] font-semibold tracking-tight text-balance">
              Caleo Construction has been building through the Nicola Valley and the Okanagan
              since {COMPANY.founded} — ground-up custom homes, additions, and renovation work,
              run by the people who are actually on the site.
            </p>
            <p className="st-line mt-8 max-w-xl text-lg leading-relaxed text-ink-soft">
              The tagline is not a slogan, it is the operating model. Reputation is the only
              thing a builder in a valley this size can trade on, and it gets rebuilt on every
              job — in the framing you never see again, in the trades who come back, and in the
              finish you live with for thirty years.
            </p>
          </div>

          <dl className="divide-y divide-line border-t border-line">
            {FACTS.map(([label, value]) => (
              <div key={label} className="st-fact flex items-baseline justify-between gap-6 py-5">
                <dt className="font-mono text-[11px] tracking-[0.16em] text-ink-soft uppercase">
                  {label}
                </dt>
                <dd className="text-right text-lg font-semibold tracking-tight">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
