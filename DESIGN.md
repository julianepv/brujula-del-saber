---
name: La Brújula del Saber
description: Colección de descubrimientos for an educational electricity portal
colors:
  deep-petrol: "#073c3b"
  learning-teal: "#12675f"
  warm-brass: "#e1b36a"
  reading-paper: "#f5f7f4"
  reading-ink: "#142e30"
  secondary-ink: "#4c6464"
  separator: "#d5e0db"
typography:
  display:
    fontFamily: "Manrope, sans-serif"
    fontSize: "clamp(3.5rem, 5.9vw, 5.35rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Manrope, sans-serif"
    fontSize: "clamp(1.6rem, 2.5vw, 2.15rem)"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Source Sans 3, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.65
  action:
    fontFamily: "Manrope, sans-serif"
    fontSize: "15px"
    fontWeight: 700
    lineHeight: 1.5
rounded:
  action: "8px"
  surface: "12px"
  learning-card: "14px"
spacing:
  compact: "12px"
  comfortable: "20px"
  panel: "28px"
  section-mobile: "48px"
  section-desktop: "80px"
components:
  button-primary:
    backgroundColor: "{colors.warm-brass}"
    textColor: "{colors.deep-petrol}"
    typography: "{typography.action}"
    rounded: "{rounded.action}"
    padding: "13px 23px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.deep-petrol}"
    typography: "{typography.action}"
    rounded: "{rounded.action}"
    padding: "13px 23px"
  learning-card:
    backgroundColor: "#ffffff"
    textColor: "{colors.reading-ink}"
    rounded: "{rounded.learning-card}"
---

# Design System: La Brújula del Saber

## Overview
**Creative North Star: "Colección de descubrimientos"**

Colección de descubrimientos: a scientific collection brought into a digital learning space. Deep petrol frames the owner’s brass compass and vintage circuit imagery; light reading surfaces keep explanations and activities comfortable in a classroom setting.

**Key Characteristics:**
- Scientific objects, not generic technology decoration.
- Clear teaching hierarchy and calm task surfaces.
- Schematic media carries concepts; Lucide carries navigation/actions.
- States describe what is actually available.

## Colors
### Primary
Deep petrol owns the photographic introduction, footer and configured-resource launch region. Learning teal carries educational headings, schematic geometry and navigational emphasis.
### Secondary
Warm brass connects the interface to the provided metal objects and identifies primary actions.
### Neutral
Reading paper is the principal page ground. Reading ink and secondary ink maintain hierarchy without fading essential text. Separator establishes genuine content boundaries.

**The Reading Surface Rule.** Atmospheric imagery belongs to introductions; extended explanations sit on a calm, high-contrast ground.

## Typography
Manrope is the locally hosted display/action family. Source Sans 3 is the locally hosted reading family. Both ship with OFL licenses under public/fonts.

The display is expressive only where the introduction earns its scale. Page titles use a smaller fluid scale; topic-card headings are compact (22px). Reading copy is 18px with comfortable line height, and reading helpers cap measure near 72 characters. Component-specific heading sizes must override global defaults; the shared heading selectors use low specificity.

## Layout
A centered maximum-width container (1280px) has desktop side space of 56px, then 32px below 1100px and 20px below 760px.
Navigation is horizontal on wide screens, switches to a labeled disclosure below 760px, and preserves active state and Escape handling.
The topic collection moves from three columns to two below 1100px and one below 700px. Activities stack below 900px. A folded laboratory guide releases full width to the simulation.
Section spacing is generous; controls and supporting text stay grouped. Deep links use standard anchors and focus the destination heading.

## Elevation & Depth
Tonal fields and full borders establish depth. The mobile navigation's small soft shadow indicates an open layer; ordinary learning cards have no shadow.
The photographic hero uses a directional shade to protect text contrast, not decorative glass or glow.

## Shapes
Actions have gently rounded corners; learning media and cards use broader, restrained corners. Only the compass logo is circular. Schematic geometry remains precise.

## Components
### Buttons
Primary actions use warm brass and deep-petrol text. Secondary actions use a full muted-teal outline. Both have a minimum height near 50px, wrap labels and include visible focus.
Hover changes surface tone without delaying navigation. Reduced motion removes nonessential transitions.
### Navigation
Active desktop links have text emphasis plus a brass underline. The mobile menu shows a labeled icon button with expanded state, a tinted active destination and keyboard Escape support.
### Learning cards
Each card pairs an accurate schematic with a concise explanation and a named link. There are no nested decorative cards.
### Inputs
Local practice radio choices and readiness checkboxes use native controls with visible teal focus. Selection is indicated by the native state as well as surface/border changes.
### Embedded resources
Missing URLs show the provider name and “enlace pendiente”. Configured resources have an explicit load action before creating an iframe. The frame stays in-page and the portal does not claim to read cross-origin answers.
### Circuit interaction
The open/closed switch has a reversible action, pressed state, matching lamp geometry and announced textual status. Its current-line transition is brief and disabled under reduced motion.

**The Honest State Rule.** Local interactions never imply platform submission, stored progress or remote grading.

## Do's and Don'ts
### Do:
- **Do** keep educational explanations on high-contrast reading surfaces.
- **Do** use the supplied circuit and compass imagery as identity anchors.
- **Do** show missing resources and external-platform limitations explicitly.
- **Do** preserve visible keyboard focus and reversible learning interactions.
### Don't:
- **Don't** present local practice as a remote grade or submission.
- **Don't** replace schematic information with decorative icon tiles.
- **Don't** place atmospheric photography behind extended reading text.

Sources: src/portal/portal.css, src/portal/topics/topics.css, src/portal/activities/activity.css and their React components. Surface-specific composition remains in .impeccable/surfaces/portal.md.

## La corriente: reviewable motion pilot
The approved local evolution replaces the photo-led pilot with a genuine procedural Three.js / React Three Fiber apparatus. It extends Colección de descubrimientos, not the other five lessons. A horizontal battery, copper conductors, brass contacts, a pivoting knife switch and a shaped glass lamp occupy one petrol bench. Rounded edges, slotted/knurled fasteners, a screw socket, internal supports and coiled filament provide inspectable geometry. Manrope and Source Sans 3, all six named lesson links and the shared CurrentExperience on the corriente detail remain unchanged. Native HTML carries all explanations and controls; the canvas is not the only source of information.

### Pilot materials and provenance
- Petrol chassis `#124744` and tabletop `#042123` carry the physical bench; the reserved stage/loading ground is `#082e30`.
- Copper `#bc7248` is the conducting wire (metalness .9, roughness .24); brass `#c7a366` owns contacts, caps and socket (.85/.28).
- Bakelite `#131e1b` grounds the switch handle and lamp base; steel `#a7b7ad` carries internal supports and battery terminals.
- Restrained physical glass uses transmission 1, opacity 1, IOR 1.46 and thickness .015. The filament emits warm `#ffae3d`; one unshadowed local light illuminates nearby surfaces only after contact. These are illustrative material settings, not measured physical properties.
- Geometry, wire paths, bulb profile and battery marking texture are authored in code. The installed Three/Fiber packages are reused; no external model, HDR, font, texture/CDN fetch or new dependency. A local RoomEnvironment/PMREM supplies reflections.

The apparatus starts open and dark. “Cerrar interruptor” is the first action; the physical blade closes its gap and the lamp responds. “Mostrar corriente” independently enables an explanatory layer: arrows complete the path through source, lamp and switch, rather than continuously animating the default scene. Conventional current is + to − externally; electrons in metallic wires move oppositely and are not consumed. “Modelo, no velocidad real” qualifies the demonstration. “Ver esquema técnico” reveals the responsive technical model; “Ver fotografía de referencia” reveals the supplied, explicitly fixed WebP. The photograph is not permanently stacked above the new scene.

### Motion timeline
| Element | Role | Starts | Duration | Motion | Relationship |
| --- | --- | --- | --- | --- | --- |
| Physical switch blade | Lead | Pointer switch action | 180ms | Finite, interruptible cubic ease-out rotation | Makes or breaks the contact; no camera movement |
| Filament and nearby warm light | Support | Blade reaches contact | Immediate | Emission/light state | Cause and effect; opening extinguishes immediately |
| Optional conventional-current arrows | Lead within explanatory layer | Explicit “Mostrar corriente”, closed circuit, visible tab/stage, unpaused and motion allowed | 7.2s/lap, linear model time | Three object transforms; WAAPI in the disclosed diagram | Only the chosen teaching layer circulates |
| Pointer button press | Support | Press | 120ms | CSS scale .98, cubic-bezier(0.23,1,0.32,1) | Immediate feedback, not a sequence |
| Camera, chassis, title, reading, reference photo, status | Static | Initial render/state change | Immediate | None | Stable anchors; status never waits on animation |

Keyboard activation and reduced motion apply the physical state immediately and retain static directional arrows when the explanatory layer is selected. Pause freezes movement without opening the circuit; the lamp remains lit. There is no decorative entrance, orbit/drag interaction, camera transition, autoplay or idle loop, and no per-frame React state update.

### Loading, fallback and limits
The scene module is dynamically imported with React.lazy/Suspense only within 240px of the stage. Reserved stage height is 340px on mobile and clamp(340px,42vw,520px) otherwise. Loading copy remains until the renderer completes its first scene render; HTML controls and reading do not depend on the canvas. A Canvas error boundary handles initialization errors; WebGL context loss is terminal for that mounted pilot, with no automatic GPU retry. Both failures show the honestly labeled static photograph, the open technical disclosure and the same native state/current/pause controls.

Canvas uses frameloop='demand': invalidate only for a finite switch transition, a necessary resize/state update or enabled visible current. Stage IntersectionObserver, document visibility and live reduced-motion listeners gate work. DPR is capped at 1.25 on mobile and 1.5 otherwise; one directional shadow map is 512/1024 respectively, with one additional unshadowed lamp light. Local environment resolution is 128; no postprocessing or bloom. Observers/listeners/WAAPI animations are removed on unmount; custom rounded geometries, battery texture, PMREM target, room and generator are disposed, while Fiber owns scene meshes/materials/renderer teardown.

Browser captures use Chromium ANGLE SwiftShader: useful for geometry, material/state and responsive review, not mobile performance claims. The clean procedural result is more stylized than the supplied photograph; photographic parity, physical-device frame times, real OS hidden-tab behavior and screen-reader listening remain unverified. The new 3D verification command and the final focused regression command encountered 30s timeouts; neither is automatically retried. Test instrumentation is being repaired before requesting explicit authorization for one new bounded verification. Passing fallback checks are not proof of a rendered apparatus. A separate parent cold-load diagnostic captured the final 1440px open apparatus after approximately five seconds without runtime errors; earlier responsive captures include prior material/loading iterations and are not a complete final visual sign-off. Production output keeps the 3D scene in a separate 931.70kB chunk (247.29kB gzip); Vite reports its size warning, which is not evidence of a measured device frame rate.

### Audit: before / after / why
| Before | After | Why |
| --- | --- | --- |
| Large fixed photograph above a separate model | Stateful 3D bench leads; photo is a disclosed reference/fallback | The object itself now demonstrates contact and illumination |
| Default continuously moving current on close | Student chooses the current layer and can independently pause | Preserve a calm apparatus and separate comfort from electrical state |
| Schematic always competes with primary image | Native technical disclosure, automatically open on GPU failure | Keep scientific explanation available without duplicating the cover |
| Photo could be mistaken for the responding lamp | Actual blade, filament and local light respond; reference remains labeled | Honest visual and announced states |
| Lightweight photo/WAAPI-only resource profile | Viewport-lazy, demand-rendered GPU scene with terminal static fallback | Bound the extra cost and keep the lesson usable without WebGL |

### Opportunities after human approval (not implemented)
- Componentes: inspect the source, resistor, switch and lamp independently; connect each physical part to its symbol and role.
- Abierto y Cerrado: deepen the existing reversible switch demonstration; compare the gap and continuous path without changing its current behavior now.
- V, I, R: bounded Ohm's-law controls with explicit units and an ideal-model qualifier; no fabricated measurements.
- Conductores: compare conductor/insulator behavior with material labels, not color alone.
- Series y Paralelos: compare complete paths, branch current and lamp failure with scientifically stated assumptions.

### Resource truth and review boundary
The active resources configuration contains six blank Genially URLs (one per topic), a blank Wayground URL and a blank Google Forms URL. Canva has no configuration entry. Real teacher URLs/embed codes are still required; no URLs, integrations, submissions or grades were fabricated. The existing configured, explicitly loaded PhET embed is unchanged.

S1 is applied to this pilot; S2 delivers only La corriente, with five components pending human approval. S5 covers scoped responsive behavior, native keyboard controls, pressed states, visible focus, reduced motion, reserved stage/image space, lazy 3D loading, demand rendering and static fallback. S6 is followed through audit documentation, working pilot, actual browser captures, lint and build; extension and publishing remain gated. Real-device frame-time profiling, assistive-technology listening and native independent review are not claimed by browser checks. The parent owns the review disposition and any further work. Surface contract: .impeccable/surfaces/current-experience.md.
