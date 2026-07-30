import { useEffect, useState } from "react"
import SiteHeader from "../components/SiteHeader"
import Footer from "../components/Footer"
import { COMPANY } from "../lib/data"
import { hasFormBackend, submitEnquiry, type Enquiry } from "../lib/forms"

type Status = "idle" | "sending" | "done" | "error"

const inputCls =
  "mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 outline-none transition-colors placeholder:text-ink-soft/50 focus:border-accent"
const labelCls = "block font-mono text-[11px] tracking-[0.16em] text-ink-soft uppercase"

const SCOPES: [string, string][] = [
  ["custom-home", "Custom home"],
  ["addition", "Addition"],
  ["renovation", "Renovation"],
  ["management", "Project management"],
  ["other", "Something else"],
]

const EMPTY: Enquiry = {
  name: "",
  email: "",
  phone: "",
  location: "",
  scope: "custom-home",
  message: "",
}

export default function Contact() {
  const [fields, setFields] = useState<Enquiry>(EMPTY)
  const [status, setStatus] = useState<Status>("idle")

  useEffect(() => {
    document.title = `Contact — ${COMPANY.name}`
  }, [])

  const set =
    (k: keyof Enquiry) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setFields((f) => ({ ...f, [k]: e.target.value }))

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (status === "sending") return
    setStatus("sending")
    const ok = await submitEnquiry(fields)
    setStatus(ok ? "done" : "error")
  }

  return (
    <>
      <SiteHeader current="contact" />
      <main className="bg-paper px-6 pt-28 pb-24 sm:px-12 sm:pt-36">
        <div className="mx-auto max-w-6xl">
          <p className="cl-fade-up font-mono text-[12px] tracking-[0.18em] text-ink-soft uppercase">
            contact
          </p>
          <h1
            className="cl-fade-up mt-3 max-w-[16ch] text-4xl leading-[1.02] font-extrabold tracking-tight sm:text-6xl"
            style={{ animationDelay: "0.06s" }}
          >
            Tell us about the build.
          </h1>
          <p
            className="cl-fade-up mt-5 max-w-[54ch] text-lg leading-relaxed text-ink-soft"
            style={{ animationDelay: "0.12s" }}
          >
            The site, the scope, and roughly when you want to be in. That is enough to start a
            real conversation — and if it is not a job for us, we will say so.
          </p>

          <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_320px]">
            <div className="cl-fade-up" style={{ animationDelay: "0.18s" }}>
              {status === "done" ? (
                <div className="cl-fade-up rounded-3xl bg-tint p-8 text-center sm:p-10">
                  <p className="text-2xl font-extrabold tracking-tight">
                    {hasFormBackend ? "Enquiry sent." : "Your email is ready to send."}
                  </p>
                  <p className="mt-2 font-mono text-[13px] text-ink-soft">
                    {hasFormBackend
                      ? "thanks — we will be in touch shortly"
                      : "check your mail app, then hit send"}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setFields(EMPTY)
                      setStatus("idle")
                    }}
                    className="press-imprint mt-6 rounded-full border border-line bg-paper px-6 py-2.5 font-semibold transition-colors hover:border-ink/40"
                  >
                    Send another
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} className="max-w-2xl">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="ct-name" className={labelCls}>
                        Name
                      </label>
                      <input
                        id="ct-name"
                        type="text"
                        required
                        value={fields.name}
                        onChange={set("name")}
                        autoComplete="name"
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label htmlFor="ct-email" className={labelCls}>
                        Email
                      </label>
                      <input
                        id="ct-email"
                        type="email"
                        required
                        value={fields.email}
                        onChange={set("email")}
                        autoComplete="email"
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label htmlFor="ct-phone" className={labelCls}>
                        Phone
                      </label>
                      <input
                        id="ct-phone"
                        type="tel"
                        value={fields.phone}
                        onChange={set("phone")}
                        autoComplete="tel"
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label htmlFor="ct-location" className={labelCls}>
                        Site location
                      </label>
                      <input
                        id="ct-location"
                        type="text"
                        value={fields.location}
                        onChange={set("location")}
                        placeholder="Town, or the lot address"
                        className={inputCls}
                      />
                    </div>
                  </div>

                  <div className="mt-5">
                    <label htmlFor="ct-scope" className={labelCls}>
                      Scope
                    </label>
                    <select
                      id="ct-scope"
                      value={fields.scope}
                      onChange={set("scope")}
                      className={inputCls}
                    >
                      {SCOPES.map(([value, label]) => (
                        <option key={value} value={value}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="mt-5">
                    <label htmlFor="ct-message" className={labelCls}>
                      About the project
                    </label>
                    <textarea
                      id="ct-message"
                      required
                      rows={6}
                      value={fields.message}
                      onChange={set("message")}
                      placeholder="Size, storeys, rough timeline, whether you have drawings yet."
                      className={`${inputCls} resize-y`}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="press-imprint mt-8 rounded-full bg-accent px-8 py-3.5 text-lg font-semibold text-accent-ink disabled:opacity-70"
                  >
                    {status === "sending" ? "Sending..." : "Send enquiry"}
                  </button>
                  {status === "error" && (
                    <p className="mt-3 text-sm text-ink-soft">
                      That did not go through. Please try again, or email{" "}
                      <a href={`mailto:${COMPANY.email}`} className="text-accent underline">
                        {COMPANY.email}
                      </a>
                      .
                    </p>
                  )}
                </form>
              )}
            </div>

            <aside
              className="cl-fade-up h-fit rounded-3xl bg-tint p-7"
              style={{ animationDelay: "0.26s" }}
            >
              <p className="font-mono text-[11px] tracking-[0.18em] text-ink-soft uppercase">
                Reach us direct
              </p>
              <dl className="mt-5 divide-y divide-line">
                <div className="py-4 first:pt-0">
                  <dt className={labelCls}>Phone</dt>
                  <dd className="mt-1 font-semibold">
                    <a href={COMPANY.phoneHref} className="transition-colors hover:text-accent">
                      {COMPANY.phone}
                    </a>
                  </dd>
                  <dd className="mt-1 font-semibold">
                    <a href={COMPANY.phoneAltHref} className="transition-colors hover:text-accent">
                      {COMPANY.phoneAlt}
                    </a>
                  </dd>
                </div>
                <div className="py-4">
                  <dt className={labelCls}>Email</dt>
                  <dd className="mt-1 font-semibold break-all">
                    <a
                      href={`mailto:${COMPANY.email}`}
                      className="transition-colors hover:text-accent"
                    >
                      {COMPANY.email}
                    </a>
                  </dd>
                </div>
                <div className="py-4">
                  <dt className={labelCls}>Based</dt>
                  <dd className="mt-1 font-semibold">{COMPANY.base}</dd>
                </div>
                <div className="py-4 last:pb-0">
                  <dt className={labelCls}>Service area</dt>
                  <dd className="mt-1 font-semibold">{COMPANY.region}</dd>
                </div>
              </dl>
              <a
                href={COMPANY.facebook}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-6 block font-mono text-[13px] text-ink-soft transition-colors hover:text-accent"
              >
                Facebook ↗
              </a>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
