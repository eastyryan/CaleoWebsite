import { useEffect, useRef } from "react"
import { Link } from "react-router-dom"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SERVICES } from "../../lib/data"

gsap.registerPlugin(ScrollTrigger)

export default function Services() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".sv-rule",
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1,
            ease: "power3.inOut",
            stagger: 0.12,
            scrollTrigger: { trigger: root.current, start: "top 74%" },
          },
        )
        gsap.fromTo(
          ".sv-body",
          { clipPath: "inset(0 0 100% 0)", y: 24 },
          {
            clipPath: "inset(0 0 0% 0)",
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.12,
            clearProps: "clipPath",
            scrollTrigger: { trigger: root.current, start: "top 74%" },
          },
        )
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} id="services" className="bg-paper px-6 pb-28 sm:px-12 sm:pb-36">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-2xl text-4xl leading-[1.02] font-extrabold tracking-tight sm:text-6xl">
            What we take on.
          </h2>
          <Link to="/contact" className="cta-brackets pb-1 text-base">
            Talk about your project
          </Link>
        </div>

        <div className="mt-16 grid gap-x-10 gap-y-14 sm:grid-cols-2">
          {SERVICES.map((s) => (
            <div key={s.n}>
              <div className="sv-rule h-px w-full origin-left bg-line" />
              <div className="sv-body pt-7">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">{s.title}</h3>
                  <span className="font-mono text-[13px] text-ink-soft">{s.n}</span>
                </div>
                <p className="mt-3.5 max-w-md leading-relaxed text-ink-soft">{s.body}</p>
                <ul className="mt-6 flex flex-wrap gap-x-2 gap-y-2">
                  {s.scope.map((item) => (
                    <li
                      key={item}
                      className="rounded-full bg-tint px-3.5 py-1.5 font-mono text-[12px] text-ink/70"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
