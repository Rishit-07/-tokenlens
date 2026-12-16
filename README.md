# TokenLens

TokenLens is an LLM cost optimizer in development for teams that pay for AI APIs. The Day 1 landing page introduces planned providers, the comparison workflow and questions about inputs, privacy and pricing accuracy.

## Run locally

With Node.js 22.12 or later from the 22.x line, or Node.js 24 or later, run these commands in this folder.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The landing page needs no environment variables.

## Checks

```sh
npm run lint
npm run type-check
npm test
npm run build
```

## Where things live

- `app/layout.tsx` defines the HTML shell, page metadata and local fonts.
- `app/page.tsx` assembles the home page from small section components. The browser handles jump links and the expandable FAQ.
- `app/landing-content.ts` holds the providers, benefits, steps and FAQ copy that the page displays.
- `app/globals.css` imports Tailwind and defines the layout, colors and responsive styles.
- `public/` contains the compressed illustrations. The hero uses a smaller image on phones.
- `LANDING_COPY.md` records the headline, CTA, provider block and FAQ for the assignment.
