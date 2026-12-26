# 254odeke.github.io

My personal site: https://254odeke.github.io

It is a static Next.js and TypeScript export, hosted on GitHub Pages.

The sky at the top is calculated, not drawn. [`lib/sky.ts`](lib/sky.ts) works out how much red, green and blue light the air scatters for a given sun height, and the slider changes that height. A test checks that the text stays readable at every position.

## Run It

Needs Node 24 or later.

```bash
npm install
npm run dev
```

Run the tests with `npm test`.
