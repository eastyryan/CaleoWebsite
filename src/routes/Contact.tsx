import { useEffect, useState } from "react"
import SiteHeader from "../components/SiteHeader"
import Footer from "../components/Footer"
import PageHead from "../components/PageHead"
import { COMPANY } from "../lib/data"
import { hasFormBackend, submitEnquiry, type Enquiry } from "../lib/forms"

type Status = "idle" | "sending" | "done" | "error"

const inputCls =
  "mt-2.5 w-full border border-line bg-paper px-4 py-3 text-[15px] font-light tracking-[0.02em] text-ink outline-none transition-colors placeholder:text-body/45 focus:border-accent"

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
      <main className="bg-paper px-6 pt-32 pb-24 sm:pt-40">
        <PageHead
          eyebrow="Contact"
          title="Tell us about the build"
          lead="The site, the scope, and roughly when you want to be in. That is enough to start a real conversation — and if it is not a job for us, we will say so."
        />

        <div className="mx-auto mt-20 grid max-w-[72rem] gap-16 lg:grid-cols-[1.5fr_1fr]">
          <div className="cl-rise" style={{ animationDelay: "0.22s" }}>
            {status === "done" ? (
              <div className="border border-line px-8 py-14 text-center">
                <p className="h-display">
                  {hasFormBackend ? "Enquiry sent" : "Your email is ready"}
                </p>
                <p className="body-lg mt-4">
                  {hasFormBackend
                    ? "Thank you — we will be in touch shortly."
                    : "Check your mail app, then hit send."}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setFields(EMPTY)
                    setStatus("idle")
                  }}
                  className="btn-block mt-9"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={submit}>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="ct-name" className="label text-body/70">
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
                    <label htmlFor="ct-email" className="label text-body/70">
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
                    <label htmlFor="ct-phone" className="label text-body/70">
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
                    <label htmlFor="ct-location" className="label text-body/70">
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

                <div className="mt-6">
                  <label htmlFor="ct-scope" className="label text-body/70">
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

                <div className="mt-6">
                  <label htmlFor="ct-message" className="label text-body/70">
                    About the project
                  </label>
                  <textarea
                    id="ct-message"
                    required
                    rows={7}
                    value={fields.message}
                    onChange={set("message")}
                    placeholder="Size, storeys, rough timeline, whether you have drawings yet."
                    className={`${inputCls} resize-y`}
                  />
                </div>

                <button type="submit" disabled={status === "sending"} className="btn-block mt-9 disabled:opacity-60">
                  {status === "sending" ? "Sending…" : "Send enquiry"}
                </button>
                {status === "error" && (
                  <p className="mt-4 text-[14px] font-light text-body">
                    That did not go through. Please try again, or email{" "}
                    <a href={`mailto:${COMPANY.email}`} className="link-rule">
                      {COMPANY.email}
                    </a>
                    .
                  </p>
                )}
              </form>
            )}
          </div>

          <aside className="cl-rise h-fit bg-shell p-9" style={{ animationDelay: "0.3s" }}>
            <p className="label text-accent">Reach us direct</p>
            <dl className="mt-7 border-t border-line">
              <div className="border-b border-line py-5">
                <dt className="label text-body/60">Phone</dt>
                <dd className="mt-2 text-[15px] font-light tracking-[0.02em]">
                  <a href={COMPANY.phoneHref} className="text-ink transition-colors hover:text-accent">
                    {COMPANY.phone}
                  </a>
                </dd>
                <dd className="mt-1 text-[15px] font-light tracking-[0.02em]">
                  <a href={COMPANY.phoneAltHref} className="text-ink transition-colors hover:text-accent">
                    {COMPANY.phoneAlt}
                  </a>
                </dd>
              </div>
              <div className="border-b border-line py-5">
                <dt className="label text-body/60">Email</dt>
                <dd className="mt-2 text-[15px] font-light break-all">
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="text-ink transition-colors hover:text-accent"
                  >
                    {COMPANY.email}
                  </a>
                </dd>
              </div>
              <div className="border-b border-line py-5">
                <dt className="label text-body/60">Based</dt>
                <dd className="mt-2 text-[15px] font-light text-ink">{COMPANY.base}</dd>
              </div>
              <div className="border-b border-line py-5">
                <dt className="label text-body/60">Service area</dt>
                <dd className="mt-2 text-[15px] font-light text-ink">{COMPANY.region}</dd>
              </div>
            </dl>
            <a
              href={COMPANY.facebook}
              target="_blank"
              rel="noreferrer noopener"
              className="link-rule mt-8 text-[14px]"
            >
              Facebook
            </a>
          </aside>
        </div>
      </main>
      <Footer />
    </>
  )
}
