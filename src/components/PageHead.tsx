/**
 * Shared inner-page masthead: eyebrow, uppercase display heading, and a lead
 * paragraph, all inside the same centred measure the landing page uses.
 */
export default function PageHead({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string
  title: string
  lead: string
}) {
  return (
    <div className="measure">
      <p className="cl-rise label text-accent">{eyebrow}</p>
      <h1 className="cl-rise h-display h-display-lg mt-6" style={{ animationDelay: "0.08s" }}>
        {title}
      </h1>
      <p className="cl-rise body-lg mt-8" style={{ animationDelay: "0.16s" }}>
        {lead}
      </p>
    </div>
  )
}
