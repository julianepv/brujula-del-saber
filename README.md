# La Brújula del Saber · Mecánica Clásica

A Spanish-language physics portal for twelfth-grade students. The cover and all five destinations are ready; course content is intentionally unpublished.

## Run locally

```sh
npm install
npm run dev -- --host 127.0.0.1 --port 4173
```

Open [http://127.0.0.1:4173/](http://127.0.0.1:4173/).

## Add course content

| Destination | What belongs here |
| --- | --- |
| Inicio (`#inicio`) | Course introduction and links to the four other sections |
| Aprende (`#aprende`) | Lessons, diagrams, and readings |
| Laboratorio (`#laboratorio`) | Experiment guides and simulations |
| Práctica (`#practica`) | Problems and exercises |
| Evaluación (`#evaluacion`) | Assessment instructions and instruments |

- Edit `src/portal/HomePage.tsx` to change the introduction or cover. The production image is `public/images/fisica-encabezado.webp`.
- Use `src/portal/navigation.ts` for section labels and descriptions. When adding real content, render it in the relevant route in `src/portal/PortalApp.tsx`, keeping the shared section layout and heading.
- `src/portal/portal.css` defines the shared styles and layout. Older electricity examples remain in the repository for reference but are not part of the active course.

## Checks

```sh
npm run build
npm run lint
node scripts/check-learning-app.cjs
```

The last command checks the rendered app, plus the preserved electricity examples. It does not test browser interactions.

With the dev server running and an existing Playwright installation, run:

```sh
PLAYWRIGHT_MODULE=/path/to/playwright/index.mjs \
PLAYWRIGHT_BROWSERS_PATH=/path/to/playwright-browsers \
node scripts/check-portal.mjs
```

The browser suite checks the cover image, all five destinations, empty states, responsive layout, and keyboard navigation. Set `PORTAL_URL` if the dev server runs at another URL.
