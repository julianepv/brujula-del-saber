# La Brújula del Saber — Classical Mechanics
Keep the existing brand and introduce an intentionally empty course structure.
Git is read-only for this task; no branch, staging, or commit.

## Specs
- S1: “Se va a mantener lo de la Brujula del saber, pero ya no va a ser electricidad. Sino de "Mecanica Clasica"”
- S2: “quiero que me dejes casi todo en blanco, solamente manten las secciones de Inicio, Aprende, Laboratorio, Práctica, Evaluación.”
- S3: “El nuevo tema, se va a tratar de "Mecanica Clasica" fisica-encabezado.webp”
- S4: “Puedes mejorar tambien toda la estructura del portal. Dejando una buena estructura para ir añadiendo el contenido. Usando la skill ui-ux-pro-max, para que se vea un portal muy profesional. Impresioname!”
- S5: “Trata de no controlar el Git, el Git solamente para consultas”

## Tasks
- T1 [S1–S5] Done — public RED/GREEN checks, content guide, course shell and cover; parent and bounded writer; commit: none (read-only Git).
- T2 [S1–S5] Done — verified build, lint, SSR/static suite, desktop/mobile cover, and read-only Git boundary; optional Playwright run unavailable; parent; commit: none (read-only Git).

## Log
- L1: Ayudame en algo, quiero reorientar este portal educativo en otro tema, Se va a mantener lo de la Brujula del saber, pero ya no va a ser electricidad. Sino de "Mecanica Clasica", quiero que me dejes casi todo en blanco, solamente manten las secciones de Inicio, Aprende, Laboratorio, Práctica, Evaluación. El nuevo tema, se va a tratar de "Mecanica Clasica" fisica-encabezado.webp, Puedes mejorar tambien toda la estructura del portal. Dejando una buena estructura para ir añadiendo el contenido. Usando la skill ui-ux-pro-max, para que se vea un portal muy profesional. Impresioname!
- L2: Trata de no controlar el Git, el Git solamente para consultas
- L3: RED observed: `node scripts/check-learning-app.cjs` exited 1 because the prior electrical landing page did not have the Classical Mechanics heading. UI/UX Pro Max style search returned Minimalism & Swiss Style. No design boards were requested or generated.
- L4: Reoriented the active app, leaving the historical electricity examples disconnected. Firefox captured the live cover at 1440×1000 and 390×900; the portal and supplied image returned HTTP 200. Small copper text failed the first contrast check at 3.86:1 on the cover; darkening the accent raised it to 4.74:1. SSR/static suite passed 22/22 after the fix. The Playwright interaction suite has no configured runner; browser script syntax passed.
- L5: Final `npm run build`, `npm run lint`, `node --check scripts/check-portal.mjs`, and `git diff --check` exited 0. `git status` still reported `main`, and `git diff --cached --name-only` was empty. The read-only native review assessment could not classify the untracked candidate; no native review was started.
