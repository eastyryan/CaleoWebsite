import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { COMPANY } from "../lib/data"

const NAV = [
  { to: "/projects", label: "Work", key: "projects" },
  { to: "/services", label: "Services", key: "services" },
  { to: "/about", label: "About", key: "about" },
  { to: "/contact", label: "Contact", key: "contact" },
] as const

export type NavKey = (typeof NAV)[number]["key"] | "home"

export default function SiteHeader({
  current,
  overlay = false,
}: {
  current: NavKey
  overlay?: boolean
}) {
  const [open, setOpen] = useState(false)

  // The sheet is a fixed overlay, so the page behind it must not scroll.
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = prev
    }
  }, [open])

  return (
    <>
      <header
        className={`${
          overlay ? "absolute" : "fixed"
        } pointer-events-none inset-x-0 top-0 z-40 flex items-start justify-between gap-3 p-4 sm:p-6`}
      >
        <div className="pointer-events-auto flex items-center gap-1 rounded-full bg-paper/90 py-2 pr-3 pl-3 shadow-[0_10px_40px_-18px_rgb(22_25_26/0.45)] ring-1 ring-line backdrop-blur-md sm:pr-4">
          <Link to="/" className="flex items-center gap-2.5" aria-label={`${COMPANY.name} home`}>
            <img src="/assets/logo-mark.png" alt="" className="h-6 w-auto" />
            <span className="font-display text-[15px] font-bold tracking-[0.14em] uppercase">
              Caleo
            </span>
          </Link>
          <span className="mx-2 hidden h-5 w-px bg-line sm:block" />
          <nav className="hidden items-center gap-4 font-mono text-[13px] sm:flex">
            {NAV.map((item) => (
              <Link
                key={item.key}
                to={item.to}
                className={
                  item.key === current
                    ? "text-accent"
                    : "text-ink-soft transition-colors hover:text-ink"
                }
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="ml-1 flex h-8 w-8 items-center justify-center sm:hidden"
          >
            <span aria-hidden="true" className="flex flex-col gap-[5px]">
              <span className="block h-[2px] w-5 bg-ink" />
              <span className="block h-[2px] w-5 bg-ink" />
            </span>
          </button>
        </div>

        <a
          href={COMPANY.phoneHref}
          className="pointer-events-auto hidden rounded-full bg-paper/90 px-4 py-2.5 font-mono text-[13px] text-ink-soft ring-1 ring-line backdrop-blur-md transition-colors hover:text-accent md:block"
        >
          {COMPANY.phone}
        </a>
      </header>

      {open && (
        <div className="fixed inset-0 z-50 bg-deep px-6 py-5 text-white sm:hidden">
          <div className="flex items-center justify-between">
            <img src="/assets/logo-mark.png" alt="" className="h-7 w-auto" />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="font-mono text-[13px] text-white/70"
            >
              close
            </button>
          </div>
          <nav className="mt-14 flex flex-col gap-1">
            {[{ to: "/", label: "Home", key: "home" as const }, ...NAV].map((item) => (
              <Link
                key={item.key}
                to={item.to}
                onClick={() => setOpen(false)}
                className={`border-b border-white/10 py-5 text-3xl font-extrabold tracking-tight ${
                  item.key === current ? "text-accent" : "text-white"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-12 font-mono text-[13px] text-white/60">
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
