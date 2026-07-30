import { useEffect, useRef } from "react"
import { Link } from "react-router-dom"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { PROJECTS } from "../../lib/data"

gsap.registerPlugin(ScrollTrigger)

const FEATURED = ["glass-gable", "exterior-firepit", "cedar-soffit"]

export default function WorkGrid() {
  const root = useRef<HTMLElement>(null)
  const shown = FEATURED.map((id) => PROJECTS.find((p) => p.id === id)!).filter(Boolean)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".work-card",
          { clipPath: "inset(100% 0 0 0)", y: 40 },
          {
            clipPath: "inset(0% 0 0 0)",
            y: 0,
            duration: 1,
            ease: "power3.out",
            stagger: 0.14,
            scrollTrigger: { trigger: root.current, start: "top 70%" },
          },
        )
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} className="bg-paper px-6 py-28 sm:px-12 sm:py-36">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-4xl leading-[1.02] font-extrabold tracking-tight sm:text-6xl">
            Recent work.
          </h2>
          <p className="max-w-xs pb-2 text-ink-soft">
            Lakeshore custom homes through the Okanagan, and valley builds closer to home.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-3">
          {shown.map((p, i) => (
            /* The stagger offset lives on a wrapper: GSAP writes an inline
               transform on .work-card, which would cancel a translate here. */
            <div key={p.id} className={i === 1 ? "sm:pt-8" : ""}>
              <Link
                to="/projects"
                className="work-card group block overflow-hidden rounded-3xl bg-tint ring-1 ring-line"
              >
                <div className="overflow-hidden">
                  <img
                    src={p.card}
                    alt={p.alt}
                    loading="lazy"
                    className="aspect-[3/4] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                </div>
                <div className="p-6">
                  <p className="font-mono text-[11px] tracking-[0.16em] text-accent uppercase">
                    {p.kind}
                  </p>
                  <h3 className="mt-2.5 text-lg font-bold tracking-tight">{p.title}</h3>
                  <p className="mt-2 font-mono text-[13px] text-ink-soft">{p.place}</p>
                </div>
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-16 sm:mt-24">
          <Link to="/projects" className="cta-underline text-xl sm:text-2xl">
            See all projects
          </Link>
        </div>
      </div>
    </section>
  )
}
