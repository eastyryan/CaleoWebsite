import { useCallback, useEffect, useRef, useState } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import SiteHeader from "../components/SiteHeader"
import Footer from "../components/Footer"
import PageHead from "../components/PageHead"
import ContactCTA from "../components/landing/ContactCTA"
import { useSmoothScroll } from "../lib/useSmoothScroll"
import { COMPANY, PROJECTS } from "../lib/data"

gsap.registerPlugin(ScrollTrigger)

export default function Projects() {
  useSmoothScroll()
  const [open, setOpen] = useState<number | null>(null)
  const grid = useRef<HTMLDivElement>(null)

  useEffect(() => {
    document.title = `Projects — ${COMPANY.name}`
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".pj-tile",
          { clipPath: "inset(12% 0 0 0)", opacity: 0 },
          {
            clipPath: "inset(0% 0 0 0)",
            opacity: 1,
            duration: 1.25,
            ease: "power3.out",
            stagger: 0.1,
            scrollTrigger: { trigger: grid.current, start: "top 85%" },
          },
        )
      })
    }, grid)
    return () => ctx.revert()
  }, [])

  const step = useCallback((d: number) => {
    setOpen((i) => (i === null ? null : (i + d + PROJECTS.length) % PROJECTS.length))
  }, [])

  useEffect(() => {
    if (open === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null)
      if (e.key === "ArrowRight") step(1)
      if (e.key === "ArrowLeft") step(-1)
    }
    window.addEventListener("keydown", onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      window.removeEventListener("keydown", onKey)
      document.body.style.overflow = prev
    }
  }, [open, step])

  const active = open === null ? null : PROJECTS[open]

  return (
    <>
      <SiteHeader current="projects" />
      <main className="bg-paper pt-32 pb-24 sm:pt-40">
        <div className="px-6">
          <PageHead
            eyebrow="Our work"
            title="Houses we have stood up"
            lead="Lakeshore custom homes through the Okanagan and valley builds closer to home — from the foundation pour through to the last piece of trim."
          />
        </div>

        <div ref={grid} className="mt-20 grid gap-0 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`Open ${p.title}`}
              className="pj-tile group relative block w-full overflow-hidden text-left"
              style={{ aspectRatio: "4 / 3" }}
            >
              <img
                src={p.card}
                alt={p.alt}
                loading={i < 3 ? "eager" : "lazy"}
                className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-deep/85 via-deep/15 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <div className="translate-y-3 p-7 transition-transform duration-500 group-hover:translate-y-0">
                  <p className="label text-[11px] text-accent">
                    {p.kind} · {p.place}
                  </p>
                  <p className="font-display mt-2 text-lg font-light tracking-[0.06em] text-white uppercase">
                    {p.title}
                  </p>
                  <p className="mt-2 max-w-sm text-[13px] leading-[1.6] font-light text-white/75">
                    {p.note}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-24 px-6">
          <ContactCTA />
        </div>
      </main>

      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          className="fixed inset-0 z-50 flex flex-col bg-deep/96"
          onClick={() => setOpen(null)}
        >
          <div className="flex items-center justify-between px-6 py-5">
            <p className="label text-white/50">
              {String((open ?? 0) + 1).padStart(2, "0")} / {String(PROJECTS.length).padStart(2, "0")}
            </p>
            <button
              type="button"
              onClick={() => setOpen(null)}
              className="label text-white/70 transition-colors hover:text-white"
            >
              Close
            </button>
          </div>
          <div
            className="flex min-h-0 flex-1 items-center justify-center px-5 pb-3 sm:px-12"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              key={active.id}
              src={active.photo}
              alt={active.alt}
              className="cl-rise max-h-full max-w-full object-contain"
            />
          </div>
          <div
            className="flex flex-wrap items-end justify-between gap-6 px-6 py-7 sm:px-12"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="max-w-xl">
              <p className="label text-accent">
                {active.kind} · {active.place}
              </p>
              <h2 className="font-display mt-3 text-xl font-light tracking-[0.06em] text-white uppercase sm:text-2xl">
                {active.title}
              </h2>
              <p className="mt-3 text-[15px] leading-[1.65] font-light text-white/70">
                {active.note}
              </p>
            </div>
            <div className="flex gap-3">
              <button type="button" onClick={() => step(-1)} className="btn-block btn-block-invert">
                Prev
              </button>
              <button type="button" onClick={() => step(1)} className="btn-block btn-block-invert">
                Next
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  )
}
