import { useEffect, useRef } from "react"
import { Link } from "react-router-dom"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { PROJECTS, type Project } from "../../lib/data"

gsap.registerPlugin(ScrollTrigger)

const byId = (id: string) => PROJECTS.find((p) => p.id === id)!

/**
 * Edge-to-edge photo mosaic: one tall plate and two stacked, butted together
 * with no gutter and bleeding to the viewport edges. Tiles clip up as they
 * enter and each plate drifts slowly inside its frame while the section
 * passes, which is enough motion to feel alive without breaking the grade.
 */
export default function Mosaic({
  big,
  top,
  bottom,
  flip = false,
}: {
  big: string
  top: string
  bottom: string
  flip?: boolean
}) {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".tile",
          { clipPath: "inset(14% 0 0 0)", opacity: 0 },
          {
            clipPath: "inset(0% 0 0 0)",
            opacity: 1,
            duration: 1.3,
            ease: "power3.out",
            stagger: 0.13,
            scrollTrigger: { trigger: root.current, start: "top 82%" },
          },
        )
        // The plates are 118% tall inside their frames, so this drift never
        // exposes an edge.
        gsap.utils.toArray<HTMLElement>(".plate").forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: -7 },
            {
              yPercent: 7,
              ease: "none",
              scrollTrigger: {
                trigger: root.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          )
        })
      })
    }, root)
    return () => ctx.revert()
  }, [])

  const bigP = byId(big)
  const topP = byId(top)
  const bottomP = byId(bottom)

  return (
    <section ref={root} className="bg-paper">
      {/* One row of three columns: the big plate's aspect ratio sets the row
          height and the stacked column stretches to match it, so the tiles
          butt together with no gutter and no leftover strip. Below `sm` they
          stack and carry their own ratios. */}
      <div className="sm:grid sm:grid-cols-3">
        <div className={`sm:col-span-2 ${flip ? "sm:order-2" : ""}`}>
          <Tile p={bigP} ratio="aspect-[4/3]" priority />
        </div>
        <div className={`grid sm:grid-rows-2 ${flip ? "sm:order-1" : ""}`}>
          <Tile p={topP} ratio="aspect-[16/11]" fill />
          <Tile p={bottomP} ratio="aspect-[16/11]" fill />
        </div>
      </div>
    </section>
  )
}

function Tile({
  p,
  ratio,
  priority = false,
  fill = false,
}: {
  p: Project
  /** Tailwind aspect class used while the tiles are stacked, below `sm`. */
  ratio: string
  priority?: boolean
  /** `fill` tiles drop the ratio at `sm` and take their height from the grid row. */
  fill?: boolean
}) {
  return (
    <Link
      to="/projects"
      className={`tile group relative block overflow-hidden ${ratio} ${
        fill ? "sm:aspect-auto sm:h-full" : ""
      }`}
    >
      <img
        src={p.photo}
        alt={p.alt}
        loading={priority ? "eager" : "lazy"}
        className="plate absolute inset-x-0 top-[-9%] h-[118%] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
      />
      {/* Caption rides in from the bottom edge on hover. */}
      <div className="absolute inset-0 flex items-end bg-gradient-to-t from-deep/80 via-deep/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <div className="translate-y-3 p-7 transition-transform duration-500 group-hover:translate-y-0">
          <p className="label text-[11px] text-accent">{p.kind}</p>
          <p className="font-display mt-2 text-lg font-light tracking-[0.06em] text-white uppercase">
            {p.title}
          </p>
        </div>
      </div>
    </Link>
  )
}
