# Educational motion design
Objective: Establish the material/scientific visual direction and deliver one reviewable pilot before extending it.
Branch: design/brujula-learning-journey. Delivery: ask-on-risk; no publishing. Checks: browser interactions/screenshots, lint, build, existing tests.

## Specs
S1. "## Objetivo

Elevar significativamente la calidad visual, interactividad y experiencia de usuario del portal La Brújula del Saber.

No quiero una interfaz genérica basada únicamente en tarjetas blancas, iconos convencionales, ilustraciones SVG básicas y bloques de texto.

Quiero una experiencia educativa digital memorable, con una dirección artística coherente y un nivel de detalle comparable al de productos digitales profesionales.

## Dirección artística

Utiliza la imagen realista existente del circuito eléctrico como principal referencia visual.

Mantén una identidad basada en:

- Verde petróleo profundo.
- Tonalidades cobre y latón.
- Iluminación cálida de bombillas.
- Materiales eléctricos realistas.
- Estética científica, tecnológica y editorial.
- Texturas, profundidad y contraste.
- Composiciones visuales cuidadosamente diseñadas.

Conserva los diagramas técnicos cuando sean necesarios para explicar conceptos, pero reemplaza su uso como portadas decorativas por ilustraciones o escenas interactivas de mayor calidad."
S2. "## Animaciones educativas

Desarrolla seis componentes visuales independientes:

1. La corriente: representación animada del flujo eléctrico en un circuito cerrado.
2. Componentes: batería, resistencia, interruptor y bombilla con interacciones individuales.
3. Abierto y cerrado: interruptor funcional y bombilla que responde a su estado.
4. Voltaje, corriente y resistencia: simulación interactiva de la ley de Ohm.
5. Conductores: comparación interactiva entre materiales conductores y aislantes.
6. Serie y paralelo: circuitos interactivos que demuestren sus diferencias.

Utiliza Motion, GSAP, CSS, SVG avanzado o Canvas según corresponda. Considera Three.js únicamente cuando aporte un beneficio visual o pedagógico real.

No utilices animaciones genéricas como sustituto de una buena dirección artística."
S3. "## Microinteracciones

Mejora los detalles del menú, navegación, botones, tarjetas, transiciones, indicadores de progreso, retroalimentación, estados de carga y respuesta de los elementos interactivos.

Aplica los principios de Emil Kowalski para curvas de aceleración, duración, fluidez, coordinación y naturalidad del movimiento."
S4. "## Estructura funcional

Conserva las cinco secciones principales:

- Inicio: bienvenida y presentación del portal.
- Aprende: seis módulos educativos y presentaciones de Genially y Canva incrustadas.
- Laboratorio: PhET Interactive integrado directamente.
- Práctica: Wayground y retroalimentación.
- Evaluación: Google Forms incrustado.

No elimines ni reemplaces las integraciones educativas existentes. Si faltan recursos, identifica claramente cuáles necesitan sus URLs o códigos de inserción reales."
S5. "## Calidad técnica

- Diseño responsive.
- Accesibilidad mediante teclado.
- Compatibilidad con prefers-reduced-motion.
- Optimización de imágenes.
- Carga diferida de recursos pesados.
- Suspensión de animaciones fuera del área visible.
- Evitar desplazamientos inesperados de contenido.
- Mantener precisión científica.
- Utilizar componentes React reutilizables.
- Mantener fluidez y buen rendimiento en celulares."
S6. "## Proceso de trabajo

1. Audita la interfaz actual.
2. Identifica oportunidades reales de animación.
3. Establece una dirección artística consistente.
4. Documenta las decisiones visuales en DESIGN.md.
5. Desarrolla primero una tarjeta educativa con el nivel de calidad requerido.
6. Permite revisar esa tarjeta antes de extender el diseño a los demás módulos.
7. Implementa las microinteracciones restantes.
8. Revisa el resultado visual mediante capturas reales del navegador.
9. Ejecuta lint y build.
10. No publiques en Cloudflare sin mi autorización.

Prioriza la calidad del resultado sobre la velocidad de implementación."

S7. The user asked: "Es posible generar imagenes realistas en 3D para hacer esas animaciones, iluminacion, movimiento y iteracciones, para conseguir un niverl de realismo". The concrete proposal was one real-time 3D current pilot with a physical switch, filament/lamp lighting, copper/brass/glass materials, retained technical diagram and accessible/static fallback, before extending the other modules. The user approved: "Puedes hacerlo". This approval does not authorize extension or publishing.

## Tasks
T1 | S1-S6 | parent + read-only explorer | done | Audit mapped active LearnPage, six topics and explicit-load embeds. Baseline lint/build exit 0; evidence L3; commit: pending ownership-safe unit.
T2 | S1,S2,S5-S7 | bounded writer (context backstop) | in_progress | Reopened on S7: replace the photo-led pilot with a genuine interactive 3D apparatus; retain supportive diagram, accessible controls/static fallback and other lessons. Prior photo pilot GREEN retained as baseline. Commit withheld: integration/documentation are pre-existing untracked files; do not absorb unrelated work.
T3 | S4-S7 | parent | pending | Reopened for actual 3D: browser open/closed captures, keyboard/reduced motion/visibility and no-WebGL fallback, bundle lazy loading, lint/build and regression suites; earlier photo-pilot evidence L4 is baseline, not proof of new 3D.
T4 | S6,S7 | human | pending | Review the genuine 3D pilot before extending remaining modules; commit: n/a.
T5 | S1,S2,S4,S5,S6 | route after T4 | pending | Implement remaining five independent educational visuals; commit: pending.
T6 | S3-S6 | route after T4 | pending | Extend navigation/microinteractions and run final responsive/visual/functional checks; commit: pending.

## Log
L1. Original user request (verbatim):

# Mejora avanzada de UI/UX y Motion Design

Actúa como un Senior Design Engineer, Director de Arte Digital y desarrollador frontend especializado en experiencias educativas interactivas de alta calidad.

Utiliza las skills disponibles:

- impeccable
- emil-design-eng
- animate
- choreograph
- improve-animations
- animation-performance
- frontend-design
- gentle-ui-design

## Objetivo

Elevar significativamente la calidad visual, interactividad y experiencia de usuario del portal La Brújula del Saber.

No quiero una interfaz genérica basada únicamente en tarjetas blancas, iconos convencionales, ilustraciones SVG básicas y bloques de texto.

Quiero una experiencia educativa digital memorable, con una dirección artística coherente y un nivel de detalle comparable al de productos digitales profesionales.

## Dirección artística

Utiliza la imagen realista existente del circuito eléctrico como principal referencia visual.

Mantén una identidad basada en:

- Verde petróleo profundo.
- Tonalidades cobre y latón.
- Iluminación cálida de bombillas.
- Materiales eléctricos realistas.
- Estética científica, tecnológica y editorial.
- Texturas, profundidad y contraste.
- Composiciones visuales cuidadosamente diseñadas.

Conserva los diagramas técnicos cuando sean necesarios para explicar conceptos, pero reemplaza su uso como portadas decorativas por ilustraciones o escenas interactivas de mayor calidad.

## Animaciones educativas

Desarrolla seis componentes visuales independientes:

1. La corriente: representación animada del flujo eléctrico en un circuito cerrado.
2. Componentes: batería, resistencia, interruptor y bombilla con interacciones individuales.
3. Abierto y cerrado: interruptor funcional y bombilla que responde a su estado.
4. Voltaje, corriente y resistencia: simulación interactiva de la ley de Ohm.
5. Conductores: comparación interactiva entre materiales conductores y aislantes.
6. Serie y paralelo: circuitos interactivos que demuestren sus diferencias.

Utiliza Motion, GSAP, CSS, SVG avanzado o Canvas según corresponda. Considera Three.js únicamente cuando aporte un beneficio visual o pedagógico real.

No utilices animaciones genéricas como sustituto de una buena dirección artística.

## Microinteracciones

Mejora los detalles del menú, navegación, botones, tarjetas, transiciones, indicadores de progreso, retroalimentación, estados de carga y respuesta de los elementos interactivos.

Aplica los principios de Emil Kowalski para curvas de aceleración, duración, fluidez, coordinación y naturalidad del movimiento.

## Estructura funcional

Conserva las cinco secciones principales:

- Inicio: bienvenida y presentación del portal.
- Aprende: seis módulos educativos y presentaciones de Genially y Canva incrustadas.
- Laboratorio: PhET Interactive integrado directamente.
- Práctica: Wayground y retroalimentación.
- Evaluación: Google Forms incrustado.

No elimines ni reemplaces las integraciones educativas existentes. Si faltan recursos, identifica claramente cuáles necesitan sus URLs o códigos de inserción reales.

## Calidad técnica

- Diseño responsive.
- Accesibilidad mediante teclado.
- Compatibilidad con prefers-reduced-motion.
- Optimización de imágenes.
- Carga diferida de recursos pesados.
- Suspensión de animaciones fuera del área visible.
- Evitar desplazamientos inesperados de contenido.
- Mantener precisión científica.
- Utilizar componentes React reutilizables.
- Mantener fluidez y buen rendimiento en celulares.

## Proceso de trabajo

1. Audita la interfaz actual.
2. Identifica oportunidades reales de animación.
3. Establece una dirección artística consistente.
4. Documenta las decisiones visuales en DESIGN.md.
5. Desarrolla primero una tarjeta educativa con el nivel de calidad requerido.
6. Permite revisar esa tarjeta antes de extender el diseño a los demás módulos.
7. Implementa las microinteracciones restantes.
8. Revisa el resultado visual mediante capturas reales del navegador.
9. Ejecuta lint y build.
10. No publiques en Cloudflare sin mi autorización.

Prioriza la calidad del resultado sobre la velocidad de implementación.

L2. Working tree contains substantial pre-existing tracked and untracked implementation. Preserve it; no blanket staging, cleanup, restoration, or deployment. Current scope ends at the pilot review gate. Existing visual identity and real circuit image are retained and deepened, not replaced by a new generic world.

L3. Read-only explorer mapped active src/portal/topics/LearnPage.tsx, existing six topic links and open/closed interaction. resources.ts has six blank Genially URLs, blank Wayground/Forms and configured PhET; Canva is absent. Parent baseline npm run lint && npm run build exit 0. Real browser baseline captures at /tmp/brujula-motion-session/before-1440.png and before-390.png, exit 0. Pilot writer mwwo3u2t-2-ks97 owns narrow additive CurrentExperience surfaces; no global motion pass or publishing. Existing live local dev preview: http://127.0.0.1:4175/.

L4. Pilot writer mwwo3u2t-2-ks97 completed T2. RED exit 1 (pilot absent), then locator/navigation synchronization errors corrected; final GREEN 6/6. Parent reran focused + portal + learning suites in job-5, exit 0: 6/6 + 11/11 browser and 21/21 reducer/SSR/static. Worker lint/build exit 0, no runtime dependency changes. Parent inspected real 1440/390 screenshots and 768 tablet screenshot; live reduced-motion preference switch paused/resumed correctly without opening circuit (exit 0). Actual hidden-tab behavior could not be induced by headless minimization and remains unverified, as do real-device profiling and screen-reader listening. Native assess: medium fallback, native unassessable because existing untracked scope is undeclared; no independent verifier indicated, no review lineage created. Detector ran once, exit 0: 194 advisory findings across pre-existing dirty scope, including 29 pilot palette/type-ramp documentation advisories; no non-advisory findings. Worker CodeGraph CLI diagnostic failed (unsupported --cwd); not used as proof. Parent comparison of worker before-copy paths failed because child TMPDIR was auto-deleted. Original source had been read in parent before edit; no staging or commit attempted because existing untracked portal/DESIGN cannot be safely absorbed as our independent work unit. No publishing. Remaining five modules and global microinteractions await T4. Risk: none (additive requested current experience; no shared helper/parser/options contract changed).

L5. Human feasibility question, verbatim: "Es posible generar imagenes realistas en 3D para hacer esas animaciones, iluminacion, movimiento y iteracciones, para conseguir un niverl de realismo". Explained distinction between flat renders/2.5D and real 3D; recommended replacing only the pilot with one real 3D experimental bench, then reviewing it. No generator or Blender was available; Three.js and React Three Fiber are already installed.

L6. Human approval, verbatim: "Puedes hacerlo". Authorized continuation: only the proposed true 3D pilot with physical switch, warm filament/light, copper/brass/glass, technical-diagram support, keyboard/reduced-motion/static fallbacks and no deployment. Reopen T2/T3 only; T4 remains the gate before T5/T6. Existing preview4175 responds200; three0.187.0/fiber9.8.2/drei10.7.9 already installed. Source provenance/dirty-work preservation unchanged.
