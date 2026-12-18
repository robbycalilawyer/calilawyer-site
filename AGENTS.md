# Repository map

CaliLawyer.com is a statically exported Next.js marketing site. Start with [README.md](README.md) for setup, architecture, design rules, approved firm facts, lead forms and publishing constraints.

- `src/app/`: App Router pages, layout, styles, sitemap and robots rules.
- `src/components/`: shared UI and lead form components.
- `src/lib/`: firm data, content, routes, SEO and structured data.
- `src/unpublished/`: content that is not a live route; see the README before publishing it.
- `public/`: static assets and Netlify's form detection file.
- `scripts/`: HTML verification and other project scripts.
- `.github/workflows/ci.yml`: the authoritative CI sequence and Node version.

Use `npm ci` to install dependencies. For the checks CI runs, follow `.github/workflows/ci.yml`: install taste-skill, lint, build, then verify the exported HTML. There is no test script in `package.json`.
