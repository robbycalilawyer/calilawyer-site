# CaliLawyer.com marketing site

Static marketing site for a California law firm. Two practices: personal
injury and lemon law.

Built with **Next.js 15** (App Router) + **TypeScript** + **Tailwind v4**,
statically exported. No backend, CMS, auth, or database. The earlier Vite /
Replit monorepo (API server, connectors SDK, mockup sandbox) is not part of
this site.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build    # static export to ./out
```

[CI](.github/workflows/ci.yml) installs dependencies with `npm ci`, then runs
lint, build, and static HTML verification. The site checks don't use editor or
agent skills, so CI doesn't install them.

## Structure

```
src/
  app/                             # App Router pages, sitemap, robots
    injury/                        # personal-injury hub + child case types
    lemon-law/                     # lemon-law hub + what-qualifies
    results about faq contact blog privacy terms
  components/                      # Header, Footer, PracticeArea, LeadForm,
                                   # SlashMotif, CaseReviewModal, FloatingCTA,
                                   # MobileBottomCTA
  lib/
    site.ts                        # firm constants + bracketed placeholders
    seo.ts schema.ts routes.ts
    content/                       # PracticeArea data
public/assets/                     # logo, white logo, portrait, OG image
```

Practice hubs and child pages render from one `PracticeArea` component.
Canonical injury URLs are `/injury` and the plural nested slugs
(`/injury/car-accidents`, `/injury/premises-liability`, and the other case
types). Flat paths from the Vite export (`/personal-injury`, `/car-accidents`,
`/slip-and-fall`) and the earlier singular nested paths redirect to those URLs.

## Design system

Colors, fonts, radii, motion, and spacing are tokens in `src/app/globals.css`.
Components reference tokens only.

- **Colors:** ink, charcoal, bone, paper, gold, white.
- **Type:** Hanken Grotesk (body and figures), Fraunces (display). Figures use tabular numbers.
- **Accessibility (WCAG 2.2 AA):** gold is not body text on light grounds;
  bone is text on dark grounds; 3px focus rings (ink on light, gold on dark)
  stay in place; motion honors `prefers-reduced-motion`.

## Lead form

`LeadForm` is offered in English, Spanish, and Armenian. The visitor's choice is
sent as `language` (`en`, `es`, `hy`). Copy lives in `src/lib/lead-form/copy.ts`;
posting and fallback logic in `src/lib/lead-form/submit.ts`.

Delivery: if `NEXT_PUBLIC_CMS_INTAKE_URL` is set at build time, the form posts
url-encoded fields to that CMS intake webhook (`/api/webhooks/intake/<token>`).
Only if that post fails does it post to `/__forms.html` as Netlify form `lead`.
With the variable unset, it posts to Netlify Forms only. Remove the fallback
once the CMS intake is live. The CMS endpoint must allow cross-origin posts
from this site, or the browser will treat every CMS post as failed. The intake
token is part of that URL, so it ships in the public JavaScript bundle: use a
token for this website only. Leads sent to the CMS skip Netlify's spam
filtering, so the CMS route has to handle spam.

Netlify Forms still needs form detection enabled and an email notification, or
submissions are not delivered. `public/__forms.html` is the static form Netlify
detects at deploy, and it is `noindex`. Success is shown only after a 2xx
response from one destination. When both fail, the visitor is told to call
(310) 331-0310. Lemon-law forms collect vehicle facts. The repair-order upload
is a labeled placeholder.

The Spanish and Armenian text is machine-drafted and hidden from visitors
until bilingual staff review it: see
[docs/lead-form-translation-review.md](docs/lead-form-translation-review.md).
`NEXT_PUBLIC_SHOW_UNREVIEWED_FORM_LANGUAGES=1` shows the drafts for review and
testing. `npm test` runs the form tests in each language.

## Approved firm facts

Phone `(310) 331-0310` (`tel:+13103310310`, schema `+1-310-331-0310`), office `315 Arden Ave Ste 10, Glendale, CA 91203`,
firm name CaliLawyer.com, responsible attorney Rober A. Terziyan, State Bar of
California No. 351959. Languages are English, Armenian, and Spanish. Fees are
stated only as “We handle cases on contingency.” Consultations are free.
Stats, case results, testimonials, and star ratings are not rendered.

## Answer pages

Placeholder guides, city pages, fee pages, and `/attorneys/robby-terziyan`
are kept under `src/unpublished` and `src/lib/content/geo`. They are not
App Router routes, not in the sitemap, and not in `llms.txt`. Live injury
case-type URLs stay under `/injury` (`/injury/car-accidents`,
`/injury/premises-liability`). The approved firm facts above are in the
header, footer, and JSON-LD.

`public/llms.txt` and `src/app/robots.ts` allow the answer-engine crawlers.
GPTBot and Google-Extended stay allowed. `npm run build` writes the static
export; `node scripts/verify-html.mjs` checks sitemap HTML for one `h1`,
JSON-LD, and absolute canonicals.
