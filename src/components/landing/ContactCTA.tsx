import { Link } from "react-router-dom"
import { COMPANY } from "../../lib/data"
import { useReveal } from "../../lib/motion"

export default function ContactCTA() {
  const root = useReveal<HTMLElement>()

  return (
    <section ref={root} className="bg-paper px-6 pb-28 sm:pb-36">
      <div className="measure border-t border-line pt-20">
        <h2 data-reveal className="h-display h-display-lg">
          Contact us
        </h2>
        <p data-reveal className="body-lg mt-7">
          We would love to discuss your upcoming project. Tell us the site, the scope, and roughly
          when you want to be in — and if it is not a job for us, we will say so.
        </p>
        <div data-reveal className="mt-10 flex flex-wrap items-center gap-x-9 gap-y-4">
          <Link to="/contact" className="btn-block">
            Get in touch
          </Link>
          <a href={COMPANY.phoneHref} className="link-rule text-[15px]">
            {COMPANY.phone}
          </a>
        </div>
      </div>
    </section>
  )
}
