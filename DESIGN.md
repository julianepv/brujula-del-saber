---
name: La Brújula del Saber
description: An editorial physics notebook for the Classical Mechanics portal.
---

# Design direction

Like the opening page of a physics notebook: warm paper, dark ink, a restrained copper accent, and the supplied experiment photograph. The compass remains the portal's mark. Use a clear reading order, generous space, and a strong typographic hierarchy rather than decorative dashboards or fabricated course content.

## Shared system

`src/portal/portal.css` is the source of truth for colors, spacing, breakpoints and type. Keep headings and navigation in Manrope; use Source Sans 3 for reading. Both are served locally. Use labeled controls and Lucide icons as supporting cues, not as replacements for labels.

| Area | Rule |
| --- | --- |
| Cover | Give the subject title and the equipment photograph equal weight. Stack the copy above the photo on narrow screens. |
| Course index | Give each destination its own clear link and a short description. Do not show progress or activity counts before they exist. |
| Section pages | Show the section title and its place in the course. Use the shared empty state while there is no published material. |
| Navigation | Keep the five destinations discoverable. Show the current page, support keyboard focus, and preserve direct hash links. |

## Adding material

Keep the page title and use subheadings for real groups of lessons or activities. Use quiet borders and spacing to separate related material. Check that longer Spanish copy wraps, that links work with a keyboard and touch, and that the view remains understandable with reduced motion.

The UI/UX Pro Max style search returned **Minimalism & Swiss Style** for the editorial direction. The original electricity artboards in `design/` are historical references, not specifications for the active course.
