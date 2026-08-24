import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { COMPANY } from "../../lib/data"

gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
  const root = useRef<HTMLElement>(null)
  const img = useRef<HTMLImageElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline()
        tl.fromTo(img.current, { scale: 1.12 }, { scale: 1, duration: 3.2, ease: "power2.out" }, 0)
          .fromTo(
            ".hero-title",
            { letterSpacing: "0.34em", opacity: 0 },
            { letterSpacing: "0.09em", opacity: 1, duration: 1.6, ease: "power3.out" },
            0.35,
          )
          .fromTo(
            ".hero-rule",
            { scaleX: 0 },
            { scaleX: 1, duration: 1.2, ease: "power3.inOut" },
            0.85,
          )
          .fromTo(
            ".hero-sub",
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, duration: 1.1, ease: "power3.out", stagger: 0.14 },
            1.0,
          )

        gsap.to(img.current, {
          yPercent: 10,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        })
        gsap.to(".hero-stack", {
          yPercent: -12,
          opacity: 0,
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
      {/* Soft scrim so white type stays readable over the photograph */}
      <div className="absolute inset-0 bg-gradient-to-b from-deep/55 via-deep/35 to-deep/60" />

      <div className="hero-stack absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
        <h1 className="hero-title font-display text-[clamp(1.6rem,4.6vw,3.1rem)] leading-[1.15] font-light tracking-[0.09em] text-white uppercase drop-shadow-[0_2px_24px_rgba(0,0,0,0.45)]">
          A Reputation Is Built
        </h1>
        <span
          aria-hidden="true"
          className="hero-rule mx-auto mt-8 block h-px w-20 origin-center bg-accent"
        />
        <p className="hero-sub mx-auto mt-8 max-w-lg text-[15px] leading-[1.7] font-light tracking-[0.02em] text-white/90 drop-shadow-[0_1px_12px_rgba(0,0,0,0.4)]">
          Custom homes, additions, and renovations throughout the Nicola Valley. Owner-run since{" "}
          {COMPANY.founded}, with a focus on quality craftsmanship and lasting results.
        </p>
      </div>

      <a
        href="#intro"
        className="hero-sub absolute bottom-9 left-1/2 z-10 -translate-x-1/2 text-center text-white/80 transition-colors hover:text-white"
      >
        <span className="label text-[11px] tracking-[0.16em]">Scroll</span>
        <svg
          viewBox="0 0 24 14"
          className="cl-nudge mx-auto mt-3 h-3 w-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          aria-hidden="true"
        >
          <path d="M1 1l11 11L23 1" />
        </svg>
      </a>
    </section>
  )
}
