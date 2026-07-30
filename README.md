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
| Type | Jost Variable (display) · Inter Variable (body) |
| Hosting | Vercel — SPA rewrites and asset caching in `vercel.json` |

```bash
npm install
npm run dev       # localhost:5173
npm run build     # tsc --noEmit && vite build
npm run preview
```

## Design system

> **This branch (`harper-style`) is an alternate direction**, modelled on the
> institutional register of large general-contractor sites such as
> harperconstruction.com. `main` carries the editorial direction. Same content,
> same assets, same routes — a different grade.

Where `main` uses heavy tracking-tight display type and rounded photo cards,
this branch is deliberately restrained:

| | `main` | `harper-style` |
| --- | --- | --- |
| Display | Outfit extrabold, tracking-tight, to 8.5rem | Jost **light**, tracking-**wide**, **uppercase**, to ~3rem |
| Copy | Left, editorial | Centred 37.5rem measure, light 300, `#555` |
| Photography | Rounded cards with rings | **Full-bleed, zero-gutter** mosaics |
| Accent | Teal on filled surfaces | Teal rationed to link rules and hairlines |
| Motion | Pinned scrubs, Ken Burns | Slow reveals, letterspacing settles, drift |

The brand teal `#02a7a0` and cool grey `#6d6e71` still come straight off the
logo artwork — this direction just spends them more sparingly.

| Token | Value | Used for |
| --- | --- | --- |
| `paper` | `#ffffff` | page canvas |
| `shell` | `#f7f7f7` | footer, aside panels |
| `ink` | `#111111` | headings |
| `body` | `#555555` | body copy |
| `accent` | `#02a7a0` | link rules, eyebrows, hairline accents |
| `line` | ink @ 14% | hairlines |
| `deep` | `#050708` | credential band, lightbox |

Type is three decisions: `.h-display` (light uppercase, wide tracking),
`.body-lg` (light, generous leading), and `.label` (small tracked caps). Chrome
is two garments: `.link-rule` (underlined inline link) and `.btn-block` (solid
square-cornered button). Motion helpers live in `src/lib/motion.ts` — a
`useReveal` hook for `[data-reveal]` children and `useParallax` for slow drift.
All motion is gated behind `prefers-reduced-motion`.

## Structure

```
src/
  routes/          Landing · Projects · ServicesPage · About · Contact
  components/
    SiteHeader     transparent-over-hero nav that solidifies on scroll
    PageHead       shared inner-page masthead
    Footer         centred light band with the full lockup
    landing/       Hero · Intro · Mosaic · Services
                   Credentials · ProjectsIntro · ContactCTA
  lib/
    data.ts        all site copy and business facts
    forms.ts       enquiry delivery
    useSmoothScroll.ts
```

`Mosaic` is the signature piece: an edge-to-edge grid where one tall plate sets the row
height and a stacked column fills it exactly, so the tiles butt together with no gutter
and bleed to the viewport edge. Each plate drifts slowly inside its frame as the section
passes, and captions ride in on hover.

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
