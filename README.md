# 254odeke.github.io

My personal site: https://254odeke.github.io

Five cloths hang under one sky, one each for community, justice, art, technology and science. It is a static Next.js and TypeScript export, hosted on GitHub Pages.

## How It Works

- **The sky** in [`lib/sky.ts`](lib/sky.ts) is calculated from Rayleigh scattering. The page runs from morning to sunset, and a test checks that dark text stays readable at every sun height. The dusk, night and dawn colours are chosen by hand.
- **The cloths** in [`app/kanga.tsx`](app/kanga.tsx) are SVG drawn in code, after the East African kanga: a border, a centre and a saying. [`lib/kanga.ts`](lib/kanga.ts) turns a visitor's name into a cloth, always the same one for the same name.

## Security

- No cookies, forms, analytics, third-party scripts or server. A name typed into the page never leaves the browser.
- [`scripts/csp.mjs`](scripts/csp.mjs) gives each built page a Content Security Policy that allows only the site's own scripts, by hash. The build fails if a page contains markup the policy would block.
- GitHub Actions are pinned to exact commits, and each deploy fails if `npm audit` finds a known vulnerability of moderate severity or higher. Dependabot checks for updates weekly.
- Known limit: GitHub Pages does not let a site set its own response headers, so other sites can still embed this one in a frame. It has nothing to click that changes data.

## Run It

Needs Node 24 or later.

```bash
npm install
npm run dev
```

Run the tests with `npm test`.
