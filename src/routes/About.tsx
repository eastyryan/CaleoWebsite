import { useEffect } from "react"
import SiteHeader from "../components/SiteHeader"
import Footer from "../components/Footer"
import PageHead from "../components/PageHead"
import ContactCTA from "../components/landing/ContactCTA"
import { useSmoothScroll } from "../lib/useSmoothScroll"
import { useReveal } from "../lib/motion"
import { COMPANY, yearsBuilding } from "../lib/data"

const FACTS: [string, string][] = [
  ["Legal name", COMPANY.legalName],
  ["Established", `April 11, ${COMPANY.founded}`],
  ["Owner", COMPANY.owner],
  ["Based", COMPANY.base],
  ["Service area", COMPANY.region],
  ["Years building", String(yearsBuilding())],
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
            title="A reputation is built. Slowly."
            lead={`${COMPANY.legalName} has been building in British Columbia's interior since April ${COMPANY.founded}, owner-run by ${COMPANY.owner}.`}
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
                The work is residential: ground-up custom homes, additions that have to read as
                though they were always there, and renovations that take a house apart and put it
                back together better. Some of it sits on the lakeshore in the Okanagan with a wall
                of glass facing the water. Some of it is a foundation in a field outside Merritt
                with a ridge behind it. It gets built the same way either way.
              </p>
              <p>
                In a region this size there is no hiding behind a brand. Your last job is your next
                lead, the trades talk to each other, and everybody knows who finishes and who does
                not. That is the whole reason the standard is what it is — not because it is
                written on a wall somewhere, but because it is the only thing that keeps the phone
                ringing.
              </p>
              <p>
                Practically, that means one point of contact from the first site walk through to the
                deficiency list, trades who have worked together on enough jobs to know each other's
                sequence, and the framing you will never see again getting the same attention as the
                finish you look at every day.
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
