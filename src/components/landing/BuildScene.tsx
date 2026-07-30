import { useEffect, useRef, useState } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { STAGES } from "../../lib/data"

gsap.registerPlugin(ScrollTrigger)

const N = STAGES.length
/** Fraction of each segment the stage holds before crossfading to the next. */
const HOLD = 0.62
const smooth = (t: number) => t * t * (3 - 2 * t)

/**
 * The scroll-scrubbed build sequence: ground, frame, systems, finish. The
 * stage pins and the four project photographs crossfade through each other as
 * the visitor scrolls, so the order of operations on a real build is something
 * you move through rather than read.
 *
 * Visitors who prefer reduced motion get the same four stages as a plain
 * stacked layout — no pin, no scrub.
 */
export default function BuildScene() {
  const root = useRef<HTMLDivElement>(null)
  const plates = useRef<(HTMLDivElement | null)[]>([])
  const bar = useRef<HTMLDivElement>(null)
  const [idx, setIdx] = useState(0)
  const idxRef = useRef(0)
  const [reduced, setReduced] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  )

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const on = () => setReduced(mq.matches)
    mq.addEventListener("change", on)
    return () => mq.removeEventListener("change", on)
  }, [])

  useEffect(() => {
    if (reduced) return

    const apply = (p: number) => {
      const seg = Math.min(N - 0.0001, Math.max(0, p) * N)
      const i = Math.floor(seg)
      const f = seg - i
      // The final segment has nothing to crossfade into, so it holds all the
      // way out rather than dissolving to an empty stage as the pin releases.
      const mix = i >= N - 1 || f <= HOLD ? 0 : smooth((f - HOLD) / (1 - HOLD))

      plates.current.forEach((el, k) => {
        if (!el) return
        const o = k === i ? 1 - mix : k === i + 1 ? mix : 0
        el.style.opacity = String(o)
        // Slow push-in across the whole scene keeps the stage from feeling static.
        el.style.transform = `scale(${(1.06 - 0.06 * Math.min(1, Math.abs(seg - k))).toFixed(4)})`
      })
      if (bar.current) bar.current.style.transform = `scaleX(${p.toFixed(4)})`

      const active = Math.min(N - 1, mix > 0.5 ? i + 1 : i)
      if (active !== idxRef.current) {
        idxRef.current = active
        setIdx(active)
      }
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: root.current,
        start: "top top",
        end: `+=${N * 90}%`,
        pin: ".build-stage",
        scrub: 0.5,
        onUpdate: (self) => apply(self.progress),
      })
      apply(0)
    }, root)

    return () => ctx.revert()
  }, [reduced])

  if (reduced) {
    return (
      <section aria-label="How a Caleo build runs" className="bg-deep px-6 py-24 text-white sm:px-12">
        <div className="mx-auto max-w-6xl">
          <p className="font-mono text-[12px] tracking-[0.18em] text-white/50 uppercase">
            the order of operations
          </p>
          <h2 className="mt-3 max-w-2xl text-4xl leading-[1.02] font-extrabold tracking-tight sm:text-6xl">
            Four stages, in this order, every time.
          </h2>
          <ol className="mt-14 grid gap-12 sm:grid-cols-2">
            {STAGES.map((s) => (
              <li key={s.id}>
                <img
                  src={s.photo}
                  alt={s.alt}
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-2xl object-cover"
                />
                <p className="mt-5 font-mono text-[12px] tracking-[0.18em] text-accent uppercase">
                  {s.n} — {s.label}
                </p>
                <h3 className="mt-2 text-2xl font-bold tracking-tight">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-white/65">{s.body}</p>
                <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[13px] text-white/50">
                  {s.marks.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>
    )
  }

  const stage = STAGES[idx]

  return (
    <div ref={root}>
      <section aria-label="How a Caleo build runs" className="build-stage relative h-[100svh] overflow-hidden bg-deep">
        {STAGES.map((s, i) => (
          <div
            key={s.id}
            ref={(el) => {
              plates.current[i] = el
            }}
            className="absolute inset-0 will-change-[opacity,transform]"
            style={{ opacity: i === 0 ? 1 : 0 }}
          >
            <img
              src={s.photo}
              alt={i === 0 ? s.alt : ""}
              aria-hidden={i === 0 ? undefined : true}
              loading={i === 0 ? "eager" : "lazy"}
              className="h-full w-full object-cover"
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-deep/90 via-deep/45 to-deep/70" />

        {/* Scene progress */}
        <div className="absolute inset-x-0 top-0 z-20 h-1 bg-white/15">
          <div ref={bar} className="h-full origin-left bg-accent" style={{ transform: "scaleX(0)" }} />
        </div>

        <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col justify-between px-6 pt-24 pb-10 text-white sm:px-0 sm:pt-28 sm:pb-14">
          <div>
            <p className="font-mono text-[12px] tracking-[0.18em] text-white/55 uppercase">
              the order of operations
            </p>
            <h2 className="mt-3 max-w-2xl text-4xl leading-[1.02] font-extrabold tracking-tight sm:text-6xl">
              Four stages, in this order, every time.
            </h2>
          </div>

          <div className="grid items-end gap-8 lg:grid-cols-[1fr_320px]">
            <div key={stage.id} className="cl-fade-up max-w-xl">
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-[clamp(3rem,7vw,5rem)] leading-none font-semibold text-accent">
                  {stage.n}
                </span>
                <span className="font-mono text-[12px] tracking-[0.22em] text-white/60 uppercase">
                  {stage.label}
                </span>
              </div>
              <h3 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
                {stage.title}
              </h3>
              <p className="mt-3 leading-relaxed text-white/75">{stage.body}</p>
            </div>

            <div className="rounded-2xl bg-deep/70 p-6 ring-1 ring-white/15 backdrop-blur-md">
              <p className="font-mono text-[11px] tracking-[0.16em] text-white/45 uppercase">
                on site now
              </p>
              <ul className="mt-4 space-y-2.5">
                {stage.marks.map((m) => (
                  <li key={m} className="flex items-center gap-2.5 font-mono text-[13px] text-white/80">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {m}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex gap-1.5">
                {STAGES.map((s, i) => (
                  <span
                    key={s.id}
                    className={`h-0.5 flex-1 transition-colors duration-300 ${
                      i <= idx ? "bg-accent" : "bg-white/20"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Full sequence stays in the accessibility tree regardless of scroll position. */}
        <ol className="sr-only">
          {STAGES.map((s) => (
            <li key={s.id}>
              {s.n} {s.label}: {s.title} {s.body} {s.marks.join(", ")}
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}
