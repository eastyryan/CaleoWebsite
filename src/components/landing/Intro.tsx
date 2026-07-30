import { Link } from "react-router-dom"
import { COMPANY } from "../../lib/data"
import { useReveal } from "../../lib/motion"

/**
 * The centred measure: a narrow column of light copy, left-aligned inside it.
 * This is the section that sets the whole page's reading rhythm.
 */
export default function Intro() {
  const root = useReveal<HTMLElement>()

  return (
    <section ref={root} id="intro" className="bg-paper px-6 py-24 sm:py-32">
      <div className="measure">
        <p data-reveal className="label text-accent">
          Since {COMPANY.founded}
        </p>
        <h2 data-reveal className="h-display h-display-lg mt-6">
          Caleo Construction has built through the Nicola Valley and the Okanagan since{" "}
          {COMPANY.founded}
        </h2>
        <p data-reveal className="body-lg mt-8">
          {COMPANY.legalName} is a residential general contractor based in {COMPANY.base}, owner-run
          by {COMPANY.owner}. The work is ground-up custom homes, additions that have to read as
          though they were always there, and renovations that take a house apart and put it back
          together better.
        </p>
        <p data-reveal className="body-lg mt-5">
          In a region this size there is no hiding behind a brand. Your last job is your next lead,
          the trades talk to each other, and everybody knows who finishes and who does not. That is
          the whole reason the standard is what it is.
        </p>
        <p data-reveal className="mt-9">
          <Link to="/about" className="link-rule text-[15px]">
            Read our story
          </Link>
        </p>
      </div>
    </section>
  )
}
