import { useEffect } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Lenis from "lenis"

gsap.registerPlugin(ScrollTrigger)

/**
 * Lenis smooth scroll wired into GSAP's ticker and ScrollTrigger.
 *
 * Some embedded webviews report a zero-height viewport briefly at boot, which
 * poisons ScrollTrigger's cached measurements — so the trigger set is
 * re-measured once the viewport reports real dimensions, and again on load.
 */
export function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const lenis = new Lenis({ lerp: 0.11 })
    lenis.on("scroll", ScrollTrigger.update)
    const raf = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    let tries = 0
    let readyRaf = 0
    const whenViewportReady = () => {
      if (window.innerHeight > 0) {
        ScrollTrigger.refresh()
        return
      }
      if (tries++ < 300) readyRaf = requestAnimationFrame(whenViewportReady)
    }
    readyRaf = requestAnimationFrame(whenViewportReady)
    const onLoad = () => ScrollTrigger.refresh()
    window.addEventListener("load", onLoad, { once: true })

    return () => {
      cancelAnimationFrame(readyRaf)
      window.removeEventListener("load", onLoad)
      gsap.ticker.remove(raf)
      lenis.destroy()
    }
  }, [])
}
