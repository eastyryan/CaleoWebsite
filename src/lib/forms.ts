import { COMPANY } from "./data"

/**
 * Enquiry delivery.
 *
 * Set VITE_FORM_ENDPOINT to a form backend that accepts a JSON POST (Formspree,
 * Web3Forms, FormSubmit's /ajax/ route, a Vercel function of your own) and the
 * form posts there. With no endpoint configured the form falls back to opening
 * the visitor's mail client with the enquiry pre-composed, so the site is never
 * a dead end on a fresh deploy.
 */
const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT as string | undefined

export type Enquiry = {
  name: string
  email: string
  phone: string
  location: string
  scope: string
  message: string
}

export const hasFormBackend = Boolean(ENDPOINT)

const SCOPE_LABEL: Record<string, string> = {
  "custom-home": "Custom home",
  addition: "Addition",
  renovation: "Renovation",
  management: "Project management",
  other: "Something else",
}

function composeBody(e: Enquiry): string {
  return [
    `Name: ${e.name}`,
    `Email: ${e.email}`,
    `Phone: ${e.phone || "—"}`,
    `Location: ${e.location || "—"}`,
    `Scope: ${SCOPE_LABEL[e.scope] ?? e.scope}`,
    "",
    e.message,
  ].join("\n")
}

/** Opens the visitor's mail client with the enquiry pre-composed. */
export function mailtoFor(e: Enquiry): string {
  const subject = `Project enquiry — ${e.name || "website"}`
  return `mailto:${COMPANY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(composeBody(e))}`
}

export async function submitEnquiry(e: Enquiry): Promise<boolean> {
  if (!ENDPOINT) {
    window.location.href = mailtoFor(e)
    return true
  }
  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        ...e,
        scope: SCOPE_LABEL[e.scope] ?? e.scope,
        _subject: `Project enquiry — ${e.name || "website"}`,
      }),
    })
    return res.ok
  } catch {
    return false
  }
}
