# 254odeke.github.io

My personal site: https://254odeke.github.io

Five kangas hang under one sky, one each for community, justice, art, technology and science. It is a static Next.js and TypeScript export, hosted on GitHub Pages.

## How It Works

- **The sky's colour** in [`lib/sky.ts`](lib/sky.ts) is calculated from Rayleigh scattering, then deepened a little, as a photograph would. A test checks that dark text stays readable at every sun height. The waves over it are a rendered image.
- **The kangas** in [`app/kanga.tsx`](app/kanga.tsx) are SVG drawn in code: a border, a centre and a saying. [`lib/kanga.ts`](lib/kanga.ts) prints a visitor's own message on one, and the same words always give the same pattern.
- **The writing list** is in [`lib/writing.ts`](lib/writing.ts). Add new articles there.
- **The glass** is plain CSS. It turns solid for people who ask their device for less transparency or more contrast.
- **The controls** in [`app/controls.tsx`](app/controls.tsx) are the section arrows, the accessibility menu and the header, which hides on the way down the page.

## Security

- No cookies, forms that send anything, analytics, third-party scripts or server. A message typed into the page never leaves the browser.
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
