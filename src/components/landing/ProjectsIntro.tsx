import { Link } from "react-router-dom"
import { useReveal } from "../../lib/motion"

export default function ProjectsIntro() {
  const root = useReveal<HTMLElement>()

  return (
    <section ref={root} className="bg-paper px-6 py-24 sm:py-32">
      <div className="measure">
        <p data-reveal className="label text-accent">
          Our work
        </p>
        <h2 data-reveal className="h-display h-display-lg mt-6">
          We take pride in the houses we have stood up
        </h2>
        <p data-reveal className="body-lg mt-8">
          Lakeshore custom homes through the Okanagan — cathedral glazing carried on exposed timber
          trusses, cedar-clad soffits, polished concrete run wall to wall — and valley builds closer
          to home, from the foundation pour through to the last piece of trim.
        </p>
        <p data-reveal className="mt-9">
          <Link to="/projects" className="link-rule text-[15px]">
            See our latest projects
          </Link>
        </p>
      </div>
    </section>
  )
}
