# La corriente pilot
Mode: Read with a student-controlled experiment. Audience: Spanish-speaking twelfth-grade students.

## Direction
Extend Colección de descubrimientos, not a new visual world. One full-width petrol chassis pairs the existing real circuit photograph with a separate precise teaching model. Manrope gives the title authority; Source Sans 3 carries the explanation. Brass identifies the switch and conventional-current direction. Copper belongs to the photographed apparatus, not decorative UI trim.

The photograph is explicitly a reference with a fixed illuminated bulb. Only the labeled model responds. Start open, show no current, and invite one clear action. Keep every other lesson, check and embed intact. Human approval precedes the remaining five modules.

## Motion thesis and timeline
Purpose: explanation and state indication, occasional student-triggered interaction. No mount entrance, idle loop or photo movement. CSS handles interruptible UI transitions; WAAPI transforms carry conventional-current markers around the complete circuit, including the source and lamp. No per-frame React state.

| Element | Role | Starts | Duration | Motion | Relationship |
| --- | --- | --- | --- | --- | --- |
| Current markers | Lead | Circuit closes, if visible and motion allowed | 7.2s per lap | Linear translate around complete loop | Together with electrical state; schematic, not real speed |
| Model lamp | Support | Circuit closes | 180ms | Opacity | Together, no staged delay; off immediately on opening |
| Switch blade | Support | Switch action | 180ms | Rotate | Together with lamp; interruptible |
| Button press | Support | Pointer press | 120ms | Scale to .98 | Direct feedback; no keyboard movement |
| Photo, title, labels, status, arrows, chassis | Static | Immediately | — | None | Reading anchors; status never waits for motion |

Keyboard activation removes spatial/state transition delays. Reduced motion keeps static directional arrows, lamp state and text; no circulating markers. User pause freezes motion without opening the circuit. IntersectionObserver and visibilitychange pause offscreen/hidden work; listeners and animations are cleaned up.

## Feel check
Inspect switch reversal and lamp response together, not as an entrance sequence. Review actual desktop/mobile open/closed browser captures before extending. Physical mid-range-device frame-budget measurements remain unverified; compositor-friendly transforms do not prove universal smoothness.
