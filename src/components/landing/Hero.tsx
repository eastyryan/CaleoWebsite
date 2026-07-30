import { useEffect, useRef } from "react"
import { Link } from "react-router-dom"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { COMPANY } from "../../lib/data"

gsap.registerPlugin(ScrollTrigger)

const LINES = [
  ["A", "reputation"],
  ["is", "built."],
]

export default function Hero() {
  const root = useRef<HTMLElement>(null)
  const img = useRef<HTMLImageElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Ken Burns settle on load.
        gsap.fromTo(img.current, { scale: 1.1 }, { scale: 1, duration: 2.4, ease: "power2.out" })
        // Headline words rise out of their clip wrappers.
        gsap.fromTo(
          ".hero-word",
          { yPercent: 115 },
          { yPercent: 0, duration: 1.05, ease: "power4.out", stagger: 0.09, delay: 0.25 },
        )
        gsap.fromTo(
          ".hero-sub",
          { opacity: 0, y: 22 },
          { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.12, delay: 0.85 },
        )
        // Parallax out.
        gsap.to(img.current, {
          yPercent: 14,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        })
        gsap.to(".hero-copy", {
          yPercent: -18,
          opacity: 0.25,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        })
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} className="relative h-[100svh] overflow-hidden bg-deep">
      <img
        ref={img}
        src="/assets/hero.webp"
        alt="A finished double-height great room with polished concrete floors, exposed beams, and a wall of glass onto the lake"
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover will-change-transform"
      />
      {/* Two scrims: the vertical one carries the copy block at the bottom (it
          lands on a bright plaster wall on narrow viewports), the horizontal
          one keeps the left column readable once the layout goes wide. */}
      <div className="absolute inset-0 bg-gradient-to-t from-deep/92 via-deep/50 to-deep/35" />
      <div className="absolute inset-0 bg-gradient-to-r from-deep/55 via-transparent to-transparent" />

      <div className="hero-copy absolute inset-x-0 bottom-0 z-10 p-6 pb-24 sm:p-12 sm:pb-20">
        <p className="hero-sub font-mono text-[10px] tracking-[0.16em] text-white/70 uppercase sm:text-[11px] sm:tracking-[0.22em]">
          {COMPANY.region} · est. {COMPANY.founded}
        </p>
        <h1
          aria-label={COMPANY.tagline}
          className="mt-5 max-w-5xl font-display text-[clamp(3.2rem,10vw,8.5rem)] leading-[0.95] font-extrabold tracking-tight text-white"
        >
          {LINES.map((line, li) => (
            <span key={li} className="block" aria-hidden="true">
              {line.map((word) => (
                <span
                  key={word}
                  className="mr-[0.22em] inline-block overflow-hidden pb-[0.08em] align-bottom last:mr-0"
                >
                  <span className="hero-word inline-block will-change-transform">{word}</span>
                </span>
              ))}
            </span>
          ))}
        </h1>
        <p className="hero-sub mt-6 max-w-lg text-lg leading-relaxed text-white/85 sm:text-xl">
          Custom homes, additions, and renovations across the Nicola Valley and the Okanagan —
          owner-run, and answering to one standard on every job.
        </p>
        <div className="hero-sub mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link to="/contact" className="cta-underline text-xl text-white sm:text-2xl" style={{ color: "white" }}>
            Start a project
          </Link>
          <Link to="/projects" className="cta-brackets text-base text-white sm:text-lg" style={{ color: "white" }}>
            See the work
          </Link>
        </div>
      </div>

      <div className="hero-sub absolute bottom-5 left-1/2 z-10 -translate-x-1/2 text-center">
        <span className="font-mono text-[11px] tracking-[0.2em] text-white/70 uppercase">scroll</span>
        <span className="mx-auto mt-2 block h-8 w-px animate-pulse bg-white/60" />
      </div>
    </section>
  )
}
