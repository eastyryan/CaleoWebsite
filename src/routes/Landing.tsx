import { useEffect } from "react"
import SiteHeader from "../components/SiteHeader"
import Footer from "../components/Footer"
import Hero from "../components/landing/Hero"
import Statement from "../components/landing/Statement"
import Services from "../components/landing/Services"
import Marquee from "../components/landing/Marquee"
import BuildScene from "../components/landing/BuildScene"
import WorkGrid from "../components/landing/WorkGrid"
import StandardBand from "../components/landing/StandardBand"
import FinalCTA from "../components/landing/FinalCTA"
import { useSmoothScroll } from "../lib/useSmoothScroll"
import { COMPANY } from "../lib/data"

export default function Landing() {
  useSmoothScroll()

  useEffect(() => {
    document.title = `${COMPANY.name} — ${COMPANY.tagline}`
  }, [])

  return (
    <>
      <SiteHeader current="home" overlay />
      <main>
        <Hero />
        <Statement />
        <Services />
        <Marquee />
        <BuildScene />
        <WorkGrid />
        <StandardBand />
        <FinalCTA />
      </main>
      <Footer />
    </>
  )
}
