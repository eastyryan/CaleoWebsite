import { Link } from "react-router-dom"
import { useReveal } from "../../lib/motion"

export default function ContactCTA() {
  const root = useReveal<HTMLElement>()

  return (
    <section ref={root} className="bg-paper px-6 pb-28 sm:pb-36">
      <div className="measure border-t border-line pt-20">
        <h2 data-reveal className="h-display h-display-lg">
          Tell us about your upcoming project
        </h2>
        <p data-reveal className="body-lg mt-7">
          Whether you’re planning a custom home, renovation, addition or commercial project, we’d
          be happy to hear what you have in mind and discuss how we can turn your ideas into
          reality.
        </p>
        <div data-reveal className="mt-10">
          <Link to="/contact" className="btn-block">
            Get in touch
          </Link>
        </div>
      </div>
    </section>
  )
}
