import { Link } from "react-router-dom"
import { COMPANY, yearsBuilding } from "../lib/data"

const NAV: [string, string][] = [
  ["/about", "About"],
  ["/services", "Services"],
  ["/projects", "Projects"],
  ["/contact", "Contact"],
]

export default function Footer() {
  return (
    <footer className="bg-shell px-6 py-16 text-center">
      <img
        src="/assets/logo-lockup.png"
        alt={`${COMPANY.name} — ${COMPANY.tagline}`}
        className="mx-auto w-44"
      />

      <nav className="mt-11 flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
        {NAV.map(([to, label]) => (
          <Link key={to} to={to} className="label text-ink transition-colors hover:text-accent">
            {label}
          </Link>
        ))}
        <a
          href={COMPANY.facebook}
          target="_blank"
          rel="noreferrer noopener"
          className="label text-ink transition-colors hover:text-accent"
        >
          Facebook
        </a>
      </nav>

      <div className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[14px] font-light tracking-[0.02em] text-body">
        <a href={COMPANY.phoneHref} className="transition-colors hover:text-accent">
          {COMPANY.phone}
        </a>
        <span aria-hidden="true" className="hidden h-3 w-px bg-line sm:block" />
        <a href={`mailto:${COMPANY.email}`} className="break-all transition-colors hover:text-accent">
          {COMPANY.email}
        </a>
        <span aria-hidden="true" className="hidden h-3 w-px bg-line sm:block" />
        <span>{COMPANY.base}</span>
      </div>

      <p className="mt-10 text-[13px] font-light tracking-[0.02em] text-body/70">
        © {new Date().getFullYear()} {COMPANY.legalName}. All rights reserved. ·{" "}
        {yearsBuilding()} years building.
      </p>
    </footer>
  )
}
