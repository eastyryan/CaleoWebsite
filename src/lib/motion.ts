import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

/**
 * Motion vocabulary for the institutional grade.
 *
 * The register here is deliberately slow and short-travel — long durations,
 * gentle eases, 14-20px of movement. Anything springier reads as a startup
 * landing page rather than a fifty-year general contractor.
 */
export const EASE = "power3.out"
export const DUR = 1.15

/**
 * Fades and lifts `[data-reveal]` descendants as they enter, in source order.
 * Returns the ref to attach to the section root.
 */
export function useReveal<T extends HTMLElement = HTMLElement>(deps: unknown[] = []) {
  const root = useRef<T>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const items = gsap.utils.toArray<HTMLElement>("[data-reveal]")
        if (!items.length) return
        gsap.fromTo(
          items,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: DUR,
            ease: EASE,
            stagger: 0.11,
            scrollTrigger: { trigger: root.current, start: "top 78%" },
          },
        )
      })
    }, root)
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return root
}

/**
 * Slow vertical drift on an image inside an overflow-hidden frame. The image
 * must be taller than its frame (see the `.parallax-frame` usage) so the
 * travel never exposes an edge.
 */
export function useParallax(selector = "[data-parallax]", distance = 8) {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>(selector).forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: -distance },
            {
              yPercent: distance,
              ease: "none",
              scrollTrigger: {
                trigger: el.parentElement ?? el,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          )
        })
      })
    }, root)
    return () => ctx.revert()
  }, [selector, distance])

  return root
}
