import { useEffect } from "react"
import SiteHeader from "../components/SiteHeader"
import Footer from "../components/Footer"
import Hero from "../components/landing/Hero"
import Intro from "../components/landing/Intro"
import Mosaic from "../components/landing/Mosaic"
import Services from "../components/landing/Services"
import Credentials from "../components/landing/Credentials"
import ProjectsIntro from "../components/landing/ProjectsIntro"
import ContactCTA from "../components/landing/ContactCTA"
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
        <Intro />
        <Mosaic big="exterior-firepit" top="glass-gable" bottom="hearth-lake" />
        <Services />
        <Credentials />
        <ProjectsIntro />
        <Mosaic big="great-room" top="cedar-soffit" bottom="stair-shiplap" flip />
        <ContactCTA />
      </main>
      <Footer />
    </>
  )
}
