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
          {COMPANY.legalName.toUpperCase()} HAS BEEN BUILDING IN THE NICOLA VALLEY SINCE{" "}
          {COMPANY.founded}
        </h2>
        <p data-reveal className="body-lg mt-8">
          Based in Merritt, British Columbia, {COMPANY.legalName} is an owner-run residential and
          light commercial general contractor. We specialize in ground-up custom homes, thoughtful
          additions designed to feel like they’ve always been part of the original home, and
          renovations that transform a house into something better.
        </p>
        <p data-reveal className="body-lg mt-5">
          In a region like ours, reputation matters. Your last project becomes your next referral,
          trades know one another, and word travels quickly. That’s why we take pride in doing
          things properly—from the first conversation to the final detail—and delivering work we’re
          proud to put our name on.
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
