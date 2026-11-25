# La Brújula del Saber

An educational electricity portal for Spanish-speaking twelfth-grade students. React + TypeScript + Tailwind/Vite, with a reusable component system and the owner-provided compass and circuit imagery.

## Run locally

```sh
npm install
npm run dev -- --host 127.0.0.1 --port 4173
```

Open http://127.0.0.1:4173/. No deployment is performed or required.

| Destination | What students can do |
| --- | --- |
| Inicio | Understand the portal and choose a learning activity |
| Aprende | Explore six schematic topic cards, explanations and immediate concept feedback |
| Laboratorio | Load the official PhET DC circuit simulation in-page and follow an experiment guide |
| Práctica | Solve a local Ohm's-law question with explanatory feedback; access the teacher's Wayground embed once configured |
| Evaluación | Review readiness and use the teacher's Google Forms embed once configured |

## Configure teacher resources

Edit **`src/portal/activities/resources.ts`**. Empty strings intentionally render labeled pending states; no fake content, submissions or scores are shown.

| Setting | Required value |
| --- | --- |
| `genially.corriente`, `componentes`, `abierto-cerrado`, `vir`, `conductores`, `series-paralelos` | The HTTPS `src` URL from each Genially presentation's embed code |
| `phet` | Official Spanish DC circuit virtual-lab URL; already configured |
| `wayground` | An embeddable HTTPS resource URL supplied by the teacher/platform, not an assumed join link |
| `googleForms` | The HTTPS URL from Google Forms → Send → Embed HTML; normally ends with `viewform?embedded=true` |

Use the source URL only, not a complete iframe/HTML snippet. Configuration is maintained in trusted source code; there is no runtime URL editor. Verify platform sharing/embedding permissions with a student account. Some resources require sign-in or block framing; the portal explains this and does not automatically open an external tab. Wayground embedding availability must be checked with the final teacher-owned activity.

Configured resources load after a student clicks their load button and stay within the current page. The portal cannot inspect cross-origin answers, confirm a remote submission or display a remote grade. PhET measurements are not stored.

Local practice, concept checks and the evaluation checklist are orientation tools, not remotely submitted grades. They reset when their section/topic is left or the page is reloaded.

## Source map

- `src/portal/PortalApp.tsx`: hash routing, responsive navigation, focus and common frame.
- `src/portal/HomePage.tsx`: introduction and learning route.
- `src/portal/topics/`: six topics, accessible schematic media and concept checks.
- `src/portal/activities/`: embedded resource component, laboratory, local practice and evaluation.
- `src/portal/portal.css`: shared tokens, self-hosted typography and responsive shell.
- `public/images/`: optimized WebP derivatives of the supplied images, with origin sidecars.
- `public/fonts/`: Manrope and Source Sans 3 with their OFL licenses.
- `PRODUCT.md`, `DESIGN.md`: product truth and implemented visual system.
- `design/brujula-discoveries/`: chosen direction and two alternatives.
- `odd/tasks/brujula-portal-redesign.md`: requirements, evidence and remaining constraints.

The earlier single-lesson components and reducer remain intact under `src/components/learning/` and `src/learning/`. Legacy concept/observation/self-evaluation/closing hashes map to their new destinations.

## Checks

```sh
npm run build
npm run lint
node scripts/check-learning-app.cjs
```

The last command covers preserved legacy reducer/component sequences plus the current React SSR entry. It is not a browser test.

For public browser checks, supply an existing Playwright module and its browser location (no portal dependency is added):

```sh
PLAYWRIGHT_MODULE=/path/to/playwright/index.mjs \
PLAYWRIGHT_BROWSERS_PATH=/path/to/playwright-browsers \
node scripts/check-portal.mjs
```

`PORTAL_URL` optionally selects a different running local app. The browser suite tests navigation, all six topic checks, reversible circuit state, practice feedback, evaluation checklist behavior, keyboard focus and 390/768/1440px reflow. It uses a clearly labeled fixture for PhET wiring; actual network availability is a separate live check.

## Delivery status

Local preview only. Genially, Wayground and Google Forms need final teacher URLs. No Cloudflare publication, push or release is part of this redesign.
