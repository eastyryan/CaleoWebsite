import { useCallback, useEffect, useState } from "react"
import SiteHeader from "../components/SiteHeader"
import Footer from "../components/Footer"
import FinalCTA from "../components/landing/FinalCTA"
import { useSmoothScroll } from "../lib/useSmoothScroll"
import { COMPANY, PROJECTS } from "../lib/data"

export default function Projects() {
  useSmoothScroll()
  const [open, setOpen] = useState<number | null>(null)

  useEffect(() => {
    document.title = `Work — ${COMPANY.name}`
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
      <main className="bg-paper px-6 pt-28 pb-24 sm:px-12 sm:pt-36">
        <div className="mx-auto max-w-6xl">
          <p className="cl-fade-up font-mono text-[12px] tracking-[0.18em] text-ink-soft uppercase">
            selected work
          </p>
          <h1
            className="cl-fade-up mt-3 max-w-[18ch] text-4xl leading-[1.02] font-extrabold tracking-tight sm:text-6xl"
            style={{ animationDelay: "0.06s" }}
          >
            Houses we have stood up.
          </h1>
          <p
            className="cl-fade-up mt-5 max-w-[56ch] text-lg leading-relaxed text-ink-soft"
            style={{ animationDelay: "0.12s" }}
          >
            Lakeshore custom homes through the Okanagan and valley builds closer to home — from
            the foundation pour through to the last piece of trim.
          </p>

          <div className="mt-16 columns-1 gap-6 sm:columns-2 lg:columns-3 [&>*]:mb-6">
            {PROJECTS.map((p, i) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`Open ${p.title}`}
                className="group block w-full break-inside-avoid overflow-hidden rounded-3xl bg-tint text-left ring-1 ring-line"
              >
                <div className="overflow-hidden">
                  <img
                    src={p.card}
                    alt={p.alt}
                    loading={i < 3 ? "eager" : "lazy"}
                    style={{ aspectRatio: p.ratio }}
                    className="w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                </div>
                <div className="p-6">
                  {/* Masonry fills column-major, so the cards carry no index —
                      a running number here would read out of order. */}
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <p className="font-mono text-[11px] tracking-[0.16em] text-accent uppercase">
                      {p.kind}
                    </p>
                    <span className="font-mono text-[12px] text-ink-soft">{p.place}</span>
                  </div>
                  <h2 className="mt-2.5 text-lg font-bold tracking-tight">{p.title}</h2>
                  <p className="mt-2 leading-relaxed text-ink-soft">{p.note}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </main>

      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          className="fixed inset-0 z-50 flex flex-col bg-deep/95 backdrop-blur-sm"
          onClick={() => setOpen(null)}
        >
          <div className="flex items-center justify-between p-5 text-white sm:p-6">
            <p className="font-mono text-[12px] tracking-[0.16em] text-white/60 uppercase">
              {String((open ?? 0) + 1).padStart(2, "0")} / {String(PROJECTS.length).padStart(2, "0")}
            </p>
            <button
              type="button"
              onClick={() => setOpen(null)}
              className="font-mono text-[13px] text-white/70 transition-colors hover:text-white"
            >
              close ✕
            </button>
          </div>
          <div
            className="flex min-h-0 flex-1 items-center justify-center px-5 pb-4 sm:px-10"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={active.photo}
              alt={active.alt}
              className="max-h-full max-w-full rounded-xl object-contain"
            />
          </div>
          <div
            className="flex flex-wrap items-end justify-between gap-5 p-5 text-white sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="max-w-xl">
              <p className="font-mono text-[11px] tracking-[0.16em] text-accent uppercase">
                {active.kind} · {active.place}
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                {active.title}
              </h2>
              <p className="mt-2 leading-relaxed text-white/70">{active.note}</p>
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => step(-1)}
                className="press-imprint rounded-full border border-white/25 px-5 py-2.5 font-mono text-[13px] text-white transition-colors hover:border-accent hover:text-accent"
              >
                ← prev
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                className="press-imprint rounded-full border border-white/25 px-5 py-2.5 font-mono text-[13px] text-white transition-colors hover:border-accent hover:text-accent"
              >
                next →
              </button>
            </div>
          </div>
        </div>
      )}

      <FinalCTA />
      <Footer />
    </>
  )
}
