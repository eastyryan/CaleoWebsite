import { useEffect } from "react"
import SiteHeader from "../components/SiteHeader"
import Footer from "../components/Footer"
import PageHead from "../components/PageHead"
import ContactCTA from "../components/landing/ContactCTA"
import { useSmoothScroll } from "../lib/useSmoothScroll"
import { useReveal } from "../lib/motion"
import { COMPANY } from "../lib/data"

const FACTS: [string, string][] = [
  ["Established", `August ${COMPANY.founded}`],
  ["Owners", COMPANY.owners],
  ["Based", COMPANY.baseShort],
  ["Service area", COMPANY.region],
]

export default function About() {
  useSmoothScroll()
  const root = useReveal<HTMLDivElement>()

  useEffect(() => {
    document.title = `About — ${COMPANY.name}`
  }, [])

  return (
    <>
      <SiteHeader current="about" />
      <main className="bg-paper pt-32 pb-24 sm:pt-40">
        <div className="px-6">
          <PageHead
            eyebrow="About"
            title="A reputation is built"
            lead={`${COMPANY.legalName} has been building in the Nicola Valley since ${COMPANY.founded}.`}
          />
        </div>

        <figure className="mt-20">
          <img
            src="/assets/framing-valley.webp"
            alt="Poured concrete foundation walls with the first interior stud walls being framed, looking out over green fields to a forested ridge"
            className="h-[44vh] w-full object-cover sm:h-[64vh]"
          />
        </figure>

        <div ref={root} className="px-6 pt-24">
          <div className="measure">
            <div data-reveal className="body-lg space-y-6">
              <p>
                As a general contractor, our work ranges from ground-up custom homes and thoughtful
                renovations and additions to select small commercial projects. We take pride in every
                project we build and understand that our reputation is earned through the quality of
                our work. That’s why we hold ourselves and our trades to a high standard, stay
                accountable throughout every stage of the project, and stand behind the workmanship
                we deliver.
              </p>
              <p>
                We provide one point of contact throughout your project, from the initial
                consultation and planning through to the final walk-through. We coordinate the
                trades, scheduling, and details behind the scenes, keeping communication clear and
                making the entire building process easier and more straightforward for you.
              </p>
            </div>

            <dl data-reveal className="mt-16 border-t border-line">
              {FACTS.map(([label, value]) => (
                <div
                  key={label}
                  className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line py-4"
                >
                  <dt className="label text-body/60">{label}</dt>
                  <dd className="text-[15px] font-light tracking-[0.02em] text-ink">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-20 px-6">
          <ContactCTA />
        </div>
      </main>
      <Footer />
    </>
  )
}
