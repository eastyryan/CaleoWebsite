# Caleo Construction

Marketing site for **Caleo Construction Ltd.** — custom homes, additions, and renovations
through the Nicola Valley and the Okanagan, British Columbia. Owner-run since 2013.

> A Reputation Is Built.

## Stack

| | |
| --- | --- |
| Build | Vite 6 + React 19 + TypeScript |
| Styling | Tailwind CSS v4 (`@theme inline` tokens in `src/styles.css`) |
| Motion | GSAP + ScrollTrigger, Lenis smooth scroll |
| Type | Outfit Variable (display) · IBM Plex Mono (technical) |
| Hosting | Vercel — SPA rewrites and asset caching in `vercel.json` |

```bash
npm install
npm run dev       # localhost:5173
npm run build     # tsc --noEmit && vite build
npm run preview
```

## Design system

The palette is three colours sampled straight off the logo artwork — teal `#02a7a0`,
cool grey `#6d6e71`, and the near-black field the lockup is drawn against. Those grade
into a "concrete paper" canvas so the project photography carries the page, with the
black field reserved for the two structural bands (the build scene and the standard band)
that need to land the way the logo does.

Tokens live as CSS custom properties in `src/styles.css` and are exposed to Tailwind
through `@theme inline`:

| Token | Value | Used for |
| --- | --- | --- |
| `paper` | `#f6f6f4` | page canvas |
| `ink` / `ink-soft` | `#16191a` / 62% | body copy |
| `accent` | `#02a7a0` | brand teal — CTAs, rules, active state |
| `tint` | `#e7efee` | card fields, the closing band |
| `line` | ink @ 16% | hairlines |
| `deep` | `#0d1112` | the black brand field |
| `steel` | `#6d6e71` | brand grey |

CTAs are bespoke per intent rather than a shared button class — `.cta-underline`
(the rationed primary), `.cta-brackets` (a framing-square viewfinder), `.press-imprint`
(solid chips). All motion is gated behind `prefers-reduced-motion`.

## Structure

```
src/
  routes/          Landing · Projects · ServicesPage · About · Contact
  components/
    SiteHeader     pill nav + full-screen mobile sheet
    Footer         dark band with the full lockup
    landing/       Hero · Statement · Services · Marquee
                   BuildScene · WorkGrid · StandardBand · FinalCTA
  lib/
    data.ts        all site copy and business facts
    forms.ts       enquiry delivery
    useSmoothScroll.ts
```

`BuildScene` is the signature piece: a pinned, scroll-scrubbed sequence that crossfades
through the four stages of a build (ground → frame → systems → finish). Visitors who
prefer reduced motion get the same four stages as a plain stacked layout.

## Content

Every business fact in `src/lib/data.ts` comes from Caleo Construction's public listings
(BBB profile, BC business directory, the Facebook page). Project entries describe what is
visible in each photograph — they are captions, not client names. **There are no invented
testimonials, awards, or statistics.** Keep it that way when editing.

To update copy, edit `src/lib/data.ts` — the routes read everything from there.

## Enquiry form

`/contact` posts through `src/lib/forms.ts`. With no backend configured it falls back to
opening the visitor's mail client with the enquiry pre-composed, so the form is never a
dead end. To deliver enquiries server-side instead, set an endpoint that accepts a JSON
`POST` (Formspree, Web3Forms, FormSubmit's `/ajax/` route, or your own function):

```bash
# .env.local, and in Vercel → Settings → Environment Variables
VITE_FORM_ENDPOINT=https://formsubmit.co/ajax/caleoconstruction@outlook.com
```

## Assets

`public/assets/` holds WebP conversions of the supplied project photography plus the
logo keyed off its black field into transparent PNGs:

- `logo-mark.png` — the house glyph alone (header, favicons)
- `logo-lockup.png` — full lockup for light surfaces
- `logo-lockup-light.png` — grey type lifted to near-white for the dark band

## Deploying

Pushes to `main` auto-deploy on Vercel. After pointing a custom domain at the project,
update the absolute URLs in `index.html` (canonical, Open Graph, JSON-LD),
`public/sitemap.xml`, and `public/robots.txt`.
