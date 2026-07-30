import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { COMPANY, yearsBuilding } from "../../lib/data"

gsap.registerPlugin(ScrollTrigger)

/**
 * Only verifiable figures belong here — no invented project counts, revenue,
 * or awards. Three real ones beat four with a filler in the fourth slot.
 */
const FIGURES: { value: string; count?: number; label: string }[] = [
  { value: String(yearsBuilding()), count: yearsBuilding(), label: "Years building" },
  { value: String(COMPANY.founded), label: "Established" },
  { value: "A+", label: "BBB rating" },
]

export default function Credentials() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".cr-item",
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 1.1,
            ease: "power3.out",
            stagger: 0.12,
            scrollTrigger: { trigger: root.current, start: "top 80%" },
          },
        )
        gsap.fromTo(
          ".cr-divider",
          { scaleY: 0 },
          {
            scaleY: 1,
            duration: 1,
            ease: "power3.inOut",
            stagger: 0.12,
            scrollTrigger: { trigger: root.current, start: "top 80%" },
          },
        )
        // Only the year count rolls; the rest are labels, not quantities.
        // It renders with the real value so a reduced-motion visitor never
        // sees a zero — this branch resets it to 0 just before rolling.
        const el = root.current?.querySelector<HTMLElement>("[data-count]")
        if (el) {
          const target = Number(el.dataset.count)
          el.textContent = "0"
          const c = { v: 0 }
          gsap.to(c, {
            v: target,
            duration: 1.9,
            ease: "power3.out",
            scrollTrigger: { trigger: root.current, start: "top 80%", once: true },
            onUpdate: () => {
              el.textContent = String(Math.round(c.v))
            },
          })
        }
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} className="bg-deep px-6 py-24 text-white sm:py-28">
      <div className="mx-auto max-w-[80rem]">
        <div className="grid gap-y-12 sm:grid-cols-3">
          {FIGURES.map((f, i) => (
            <div key={f.label} className="relative px-2 text-center sm:px-8">
              {i > 0 && (
                <span
                  aria-hidden="true"
                  className="cr-divider absolute inset-y-0 left-0 hidden w-px origin-center bg-white/15 sm:block"
                />
              )}
              <div className="cr-item">
                <p className="font-display text-[clamp(2.6rem,5.5vw,4rem)] leading-none font-light tracking-[0.04em] text-white">
                  {f.count !== undefined ? <span data-count={f.count}>{f.count}</span> : f.value}
                </p>
                <p className="label mt-5 text-white/45">{f.label}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="cr-item mx-auto mt-16 max-w-xl text-center text-[15px] leading-[1.7] font-light tracking-[0.02em] text-white/60">
          {COMPANY.legalName} has been building in British Columbia's interior since April{" "}
          {COMPANY.founded}, holding an A+ rating on its Better Business Bureau profile.
        </p>
      </div>
    </section>
  )
}
