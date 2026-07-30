import { Link } from "react-router-dom"
import { COMPANY, yearsBuilding } from "../lib/data"

const NAV: [string, string][] = [
  ["/projects", "Work"],
  ["/services", "Services"],
  ["/about", "About"],
  ["/contact", "Contact"],
]

export default function Footer() {
  return (
    <footer className="bg-deep px-6 pt-20 pb-10 text-white sm:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <img
              src="/assets/logo-lockup-light.png"
              alt={`${COMPANY.name} — ${COMPANY.tagline}`}
              className="w-52"
            />
            <p className="mt-6 max-w-xs leading-relaxed text-white/60">
              Custom homes, additions, and renovations through {COMPANY.region}. Owner-run
              since {COMPANY.founded}.
            </p>
          </div>

          <div>
            <p className="font-mono text-[11px] tracking-[0.18em] text-white/40 uppercase">
              Site
            </p>
            <nav className="mt-5 flex flex-col gap-3">
              {NAV.map(([to, label]) => (
                <Link
                  key={to}
                  to={to}
                  className="w-fit font-mono text-[13px] text-white/70 transition-colors hover:text-accent"
                >
                  {label}
                </Link>
              ))}
              <a
                href={COMPANY.facebook}
                target="_blank"
                rel="noreferrer noopener"
                className="w-fit font-mono text-[13px] text-white/70 transition-colors hover:text-accent"
              >
                Facebook ↗
              </a>
            </nav>
          </div>

          <div>
            <p className="font-mono text-[11px] tracking-[0.18em] text-white/40 uppercase">
              Reach us
            </p>
            <div className="mt-5 flex flex-col gap-3 font-mono text-[13px] text-white/70">
              <a href={COMPANY.phoneHref} className="w-fit transition-colors hover:text-accent">
                {COMPANY.phone}
              </a>
              <a
                href={`mailto:${COMPANY.email}`}
                className="w-fit break-all transition-colors hover:text-accent"
              >
                {COMPANY.email}
              </a>
              <span className="text-white/50">{COMPANY.base}</span>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/10 pt-7 font-mono text-[12px] text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {COMPANY.legalName} · {yearsBuilding()} years building
          </p>
          <p className="text-white/50">{COMPANY.tagline}</p>
        </div>
      </div>
    </footer>
  )
}
