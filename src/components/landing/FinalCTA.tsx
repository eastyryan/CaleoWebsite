import { useEffect, useRef } from "react"
import { Link } from "react-router-dom"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { COMPANY } from "../../lib/data"

gsap.registerPlugin(ScrollTrigger)

export default function FinalCTA() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".fc-item",
          { opacity: 0, scale: 0.96, y: 30 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.12,
            scrollTrigger: { trigger: root.current, start: "top 68%" },
          },
        )
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} className="bg-tint px-6 py-32 text-center sm:py-44">
      <div className="mx-auto max-w-3xl">
        <img
          src="/assets/logo-mark.png"
          alt=""
          className="fc-item mx-auto mb-10 h-10 w-auto"
        />
        <h2 className="fc-item text-5xl leading-[0.98] font-extrabold tracking-tight sm:text-7xl">
          Got a build in mind?
          <span className="mt-2 block text-accent">Let's talk it through.</span>
        </h2>
        <p className="fc-item mx-auto mt-7 max-w-md text-lg leading-relaxed text-ink-soft">
          Tell us the site, the scope, and roughly when you want to be in. We will tell you
          straight whether it is a job for us.
        </p>
        <div className="fc-item mt-12 flex flex-col items-center gap-6">
          <Link
            to="/contact"
            className="press-imprint flex w-full max-w-md items-center justify-between rounded-2xl bg-ink px-7 py-5 text-paper transition-colors duration-300 hover:bg-accent"
          >
            <span className="font-mono text-[13px]">no obligation</span>
            <span className="text-lg font-bold">Start a project →</span>
          </Link>
          <a href={COMPANY.phoneHref} className="cta-brackets text-ink">
            or call {COMPANY.phone}
          </a>
        </div>
      </div>
    </section>
  )
}
