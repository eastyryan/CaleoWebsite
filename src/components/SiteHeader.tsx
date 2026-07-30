import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { COMPANY } from "../lib/data"

const NAV = [
  { to: "/", label: "Home", key: "home" },
  { to: "/about", label: "About", key: "about" },
  { to: "/services", label: "Services", key: "services" },
  { to: "/projects", label: "Projects", key: "projects" },
  { to: "/contact", label: "Contact", key: "contact" },
] as const

export type NavKey = (typeof NAV)[number]["key"]

/**
 * Logo left, tracked uppercase nav right. Over the hero it sits transparent on
 * the photograph; on inner pages it becomes a solid white bar. It also flips
 * to solid once the hero has scrolled past, so the nav never sits on a busy
 * part of the image.
 */
export default function SiteHeader({
  current,
  overlay = false,
}: {
  current: NavKey
  overlay?: boolean
}) {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(!overlay)

  useEffect(() => {
    if (!overlay) return
    const onScroll = () => setSolid(window.scrollY > window.innerHeight * 0.82)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [overlay])

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = prev
    }
  }, [open])

  const onDark = overlay && !solid

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow,padding] duration-500 ${
          onDark
            ? "bg-transparent py-7"
            : "bg-paper py-4 shadow-[0_1px_0_0_rgb(17_17_17/0.09)]"
        }`}
      >
        <div className="mx-auto flex max-w-[92rem] items-center justify-between px-6 sm:px-10">
          <Link to="/" className="flex items-center gap-3" aria-label={`${COMPANY.name} home`}>
            <img
              src="/assets/logo-mark.png"
              alt=""
              className={`w-auto transition-all duration-500 ${onDark ? "h-9" : "h-7"}`}
            />
            <span
              className={`font-display text-[15px] font-light tracking-[0.24em] uppercase transition-colors duration-500 ${
                onDark ? "text-white" : "text-ink"
              }`}
            >
              Caleo
            </span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {NAV.map((item) => (
              <Link
                key={item.key}
                to={item.to}
                className={`nav-item relative ${
                  onDark
                    ? item.key === current
                      ? "text-white"
                      : "text-white/65 hover:text-white"
                    : item.key === current
                      ? "text-ink"
                      : "text-body hover:text-ink"
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute -bottom-1.5 left-0 h-px w-full origin-left bg-accent transition-transform duration-400 ${
                    item.key === current ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            ))}
            <a
              href={COMPANY.phoneHref}
              className={`nav-item ${onDark ? "text-white/65 hover:text-white" : "text-body hover:text-ink"}`}
            >
              {COMPANY.phone}
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="flex h-9 w-9 flex-col items-end justify-center gap-[6px] lg:hidden"
          >
            <span
              aria-hidden="true"
              className={`block h-px w-7 transition-colors duration-500 ${onDark ? "bg-white" : "bg-ink"}`}
            />
            <span
              aria-hidden="true"
              className={`block h-px w-5 transition-colors duration-500 ${onDark ? "bg-white" : "bg-ink"}`}
            />
          </button>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-50 flex flex-col bg-deep px-6 py-6 text-white lg:hidden">
          <div className="flex items-center justify-between">
            <img src="/assets/logo-mark.png" alt="" className="h-8 w-auto" />
            <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="label text-white/60">
              Close
            </button>
          </div>
          <nav className="mt-16 flex flex-col">
            {NAV.map((item, i) => (
              <Link
                key={item.key}
                to={item.to}
                onClick={() => setOpen(false)}
                style={{ animationDelay: `${i * 60}ms` }}
                className={`cl-rise h-display border-b border-white/12 py-6 ${
                  item.key === current ? "text-accent" : "text-white"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-auto pt-10 text-[13px] tracking-[0.04em] text-white/55">
            <a href={COMPANY.phoneHref} className="block py-1">
              {COMPANY.phone}
            </a>
            <a href={`mailto:${COMPANY.email}`} className="block py-1 break-all">
              {COMPANY.email}
            </a>
          </div>
        </div>
      )}
    </>
  )
}
