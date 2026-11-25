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
One spacious photographic/scientific composition extends Colección de descubrimientos. The existing circuit-hero.webp is the principal material scene: copper conductors, brass contacts and warm light within a deep-petrol chassis. Manrope and Source Sans 3 remain unchanged. The first full-width Aprende entry is an experiment, not an anchor wrapping buttons; its separate named lesson link remains available. The same CurrentExperience is reused in the corriente lesson. Other lessons are preserved; this is not approval to redesign the remaining five.

The photograph is a fixed reference, explicitly labeled as not responding to the model's switch. The separate accurate circuit starts open and unlit. Closing it reveals conventional current from + to − in the external circuit, with markers completing the loop through the source and lamp. Electron motion in metallic wires is opposite; the lamp transforms energy, not electrons. The qualifier “Modelo, no velocidad real” prevents a speed claim. Static arrows preserve direction without animation.

### Motion timeline
| Element | Role | Starts | Duration | Motion | Relationship |
| --- | --- | --- | --- | --- | --- |
| Conventional-current markers | Lead | Explicit close, only on-screen/visible with motion allowed | 7.2s/lap, linear | WAAPI transform around complete loop | Together with electrical state, never a lamp-start delay |
| Model lamp | Support | Close | 180ms | CSS opacity | Together with flow; immediately off on opening |
| Switch blade | Support | Switch action | 180ms | Interruptible CSS rotation, cubic-bezier(0.23,1,0.32,1) | Together with lamp |
| Pointer button press | Support | Press | 120ms | Scale .98, same ease-out | Immediate feedback, not a sequence |
| Photo, chassis, title, explanations, arrows, status | Static | Initial render/state change | Immediate | None | Stable reading anchors |

No decorative entrance or idle loop. Keyboard state changes have no transition delay. User pause freezes the markers without opening the circuit; reopening immediately stops current and illumination. IntersectionObserver, visibilitychange and live motion-preference listeners control playback and are cleaned up on unmount. Reduced motion shows static arrows, lamp state and announced text, with no circulating markers. No animation library, per-frame React updates, image duplication, or global CSS changes. The existing WebP has intrinsic dimensions and a reserved scene; no heavy new resources are loaded.

### Audit: before / after / why
| Before | After | Why |
| --- | --- | --- |
| Six similarly weighted schematic covers | One photographic pilot leads; five existing entries remain | Spend visual ambition on one reviewable learning experience |
| Current schematic only illustrates a statement | Reversible switch, complete-loop markers, lamp and announced status | Make cause, path and result observable |
| Hero photograph only on Inicio | Reference apparatus accompanies a distinct stateful model | Deepen material identity without pretending the photograph changes |
| No independent movement control in the current lesson | Pause/resume leaves electrical state intact | Separate visual comfort from the scientific experiment |
| Potential motion without viewport lifecycle | Visibility/preference gates and cleanup | Avoid unnecessary work and preserve a meaningful reduced-motion view |
| Uniform card navigation pattern | Native action buttons plus “Explorar La corriente” link | Preserve keyboard semantics and all six named destinations |

### Opportunities after human approval (not implemented)
- Componentes: inspect the source, resistor, switch and lamp independently; connect each physical part to its symbol and role.
- Abierto y Cerrado: deepen the existing reversible switch demonstration; compare the gap and continuous path without changing its current behavior now.
- V, I, R: bounded Ohm's-law controls with explicit units and an ideal-model qualifier; no fabricated measurements.
- Conductores: compare conductor/insulator behavior with material labels, not color alone.
- Series y Paralelos: compare complete paths, branch current and lamp failure with scientifically stated assumptions.

### Resource truth and review boundary
The active resources configuration contains six blank Genially URLs (one per topic), a blank Wayground URL and a blank Google Forms URL. Canva has no configuration entry. Real teacher URLs/embed codes are still required; no URLs, integrations, submissions or grades were fabricated. The existing configured, explicitly loaded PhET embed is unchanged.

S1 is applied to this pilot; S2 delivers only La corriente, with five components pending human approval. S5 covers scoped responsive behavior, native keyboard controls, pressed states, visible focus, reduced motion, reserved image space and playback suspension. S6 is followed through audit documentation, working pilot, actual browser captures, lint and build; extension and publishing remain gated. Real-device frame-time profiling, assistive-technology listening and native independent review are not claimed by browser checks. The parent owns the review disposition and any further work. Surface contract: .impeccable/surfaces/current-experience.md.
