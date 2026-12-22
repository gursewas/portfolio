/*
 * Styles for the Projects gallery and detail view, rendered in a <style> tag
 * like the rest of the site. Tokens match App.jsx: black and white, system
 * sans for text, IBM Plex Mono for small labels, uppercase tracked headings,
 * and the cubic-bezier(0.16, 1, 0.3, 1) ease used for site motion.
 */
export const css = `
.pg {
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  --mono: 'IBM Plex Mono', monospace;
  --muted: rgba(255,255,255,0.5);
  --water: #8fb8cf;
  background: #000;
  color: #fff;
}
.pg-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 64px 32px 160px;
}

/* ===== HEADER =====
   Left-aligned title on the grid's left edge, leading straight into it. */
.pg-head {
  margin-bottom: 40px;
}
.pg-title {
  font-size: clamp(44px, 5.6vw, 76px);
  font-weight: 300;
  letter-spacing: -0.035em;
  line-height: 0.95;
}

/* ===== GRID ===== */
.pg-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 64px 40px;
}
.pg-card {
  display: block;
  color: inherit;
  text-decoration: none;
  outline: none;
  cursor: pointer;
}
.pg-card-media {
  position: relative;
  aspect-ratio: 4 / 3;
  border-radius: 4px;
  overflow: hidden;
  background: #0a0a0a;
}
.pg-card-media .pg-photo { display: block; width: 100%; height: 100%; object-fit: cover; }
/* Hover and keyboard focus: the image brightens and zooms within its frame
   (overflow hidden, transform only, so nothing around it moves). */
.pg-card {
  --hover: 320ms cubic-bezier(0.2, 0.7, 0.2, 1);
}
.pg-card-media .dw-plate, .pg-card-media .pg-photo {
  opacity: 0.82;
  transform: scale(1.001);
  transition: opacity var(--hover), transform var(--hover);
}
.pg-card:hover .dw-plate, .pg-card:hover .pg-photo,
.pg-card:focus-visible .dw-plate, .pg-card:focus-visible .pg-photo { opacity: 1; transform: scale(1.06); }
.pg-card:focus-visible .pg-card-media { outline: 1px solid #fff; outline-offset: 6px; }
.pg-card-body {
  padding-top: 20px;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 24px;
}
.pg-card-title {
  font-size: 19px;
  font-weight: 500;
  letter-spacing: -0.005em;
  max-width: 34em;
}
/* A small arrow disc turns into the image's upper corner. */
.pg-card-go {
  position: absolute;
  top: 16px;
  right: 16px;
  z-index: 1;
  width: 40px;
  height: 40px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: #fff;
  color: #000;
  box-shadow: 0 2px 10px rgba(0,0,0,0.22);
  opacity: 0;
  transform: scale(0.6) rotate(-45deg);
  transition: opacity var(--hover), transform var(--hover);
  pointer-events: none;
}
.pg-card:hover .pg-card-go, .pg-card:focus-visible .pg-card-go { opacity: 1; transform: none; }
/* The title underlines from the left, following each wrapped line. */
.pg-card-title-text {
  background: linear-gradient(currentColor, currentColor) no-repeat 0 100% / 0 1px;
  -webkit-box-decoration-break: clone;
  box-decoration-break: clone;
  padding-bottom: 2px;
  transition: background-size var(--hover);
}
.pg-card:hover .pg-card-title-text, .pg-card:focus-visible .pg-card-title-text { background-size: 100% 1px; }
/* Touch screens have no hover: a quiet arrow beside each title instead. */
.pg-card-arrow { display: none; flex-shrink: 0; font-size: 17px; color: var(--muted); }
@media (hover: none) {
  .pg-card-arrow { display: inline; }
  .pg-card-go { display: none; }
}

/* ===== DRAWING PLATES ===== */
.dw-plate { display: block; width: 100%; height: 100%; }
.dw-bg { fill: #070707; }
.dw-grid { fill: none; stroke: rgba(255,255,255,0.045); stroke-width: 0.6; }
.dw-plate .dw-l, .dw-plate .dw-l2, .dw-plate .dw-f, .dw-plate .dw-x,
.dw-plate .dw-bold, .dw-plate .dw-w { fill: none; stroke-linecap: round; stroke-linejoin: round; }
.dw-l { stroke: rgba(255,255,255,0.8); stroke-width: 1.2; }
.dw-l2 { stroke: rgba(255,255,255,0.5); stroke-width: 1; }
.dw-f { stroke: rgba(255,255,255,0.26); stroke-width: 0.8; }
.dw-x { stroke: rgba(255,255,255,0.13); stroke-width: 0.7; }
.dw-bold { stroke: #fff; stroke-width: 2; }
.dw-w { stroke: var(--water, #8fb8cf); stroke-width: 1.4; }
.dw-w.dw-wide { stroke-width: 2.2; }
.dw-w.dw-thin { stroke-width: 0.8; opacity: 0.7; }
.dw-plate .dw-solid { fill: #070707; }
.dw-plate .dw-fillw { fill: rgba(255,255,255,0.8); }
.dw-plate .dw-pad { fill: #070707; }
.dw-wf { fill: var(--water, #8fb8cf); fill-opacity: 0.16; stroke: none; }
.dw-plate .dw-wf3 { fill: var(--water, #8fb8cf); fill-opacity: 0.08; }
.dw-wf2 { opacity: 0.9; }
.dw-dot { fill: rgba(255,255,255,0.7); stroke: none; }
.dw-dot-f { fill: rgba(255,255,255,0.22); }
.dw-hatch { stroke: rgba(255,255,255,0.14); stroke-width: 1; }
.dw-hatch-w { stroke: var(--water, #8fb8cf); stroke-opacity: 0.4; }
.dw-path-o { fill: none; stroke: rgba(255,255,255,0.55); stroke-linecap: round; }
.dw-path-i { fill: none; stroke: #070707; stroke-linecap: round; }
.dw-t {
  font-family: 'IBM Plex Mono', monospace;
  fill: rgba(255,255,255,0.62);
  letter-spacing: 0.08em;
  paint-order: stroke;
  stroke: #070707;
  stroke-width: 3px;
  stroke-linejoin: round;
}
.dw-t.dw-strong { fill: rgba(255,255,255,0.9); font-weight: 500; }
/* Full sheets trace their main lines when they scroll into view */
.dw-d { stroke-dasharray: 1; stroke-dashoffset: 1; transition: stroke-dashoffset 2.2s var(--ease, ease); }
.dw-d2 { transition-delay: 0.4s; }
.is-drawn .dw-d { stroke-dashoffset: 0; }
.dw-fade { opacity: 0; transition: opacity 1.4s ease 0.1s; }
.dw-fade2 { transition-delay: 0.4s; }
.is-drawn .dw-fade { opacity: 1; }
/* Previews show linework only */
.dw-card .dw-t, .dw-card .dw-legend, .dw-card .dw-anno, .dw-card .dw-grid { display: none; }
.dw-card .dw-d, .dw-card .dw-fade { transition: none; }

/* ===== RESPONSIVE ===== */
@media (max-width: 700px) {
  .pg-inner { padding: 48px 20px 112px; }
  .pg-head { margin-bottom: 28px; }
  .pg-grid { grid-template-columns: minmax(0, 1fr); gap: 48px; }
  .pg-card-body { padding-top: 16px; }
}

@media (prefers-reduced-motion: reduce) {
  .pg * { animation: none !important; transition-duration: 0.01ms !important; }
  .dw-d { stroke-dasharray: none; stroke-dashoffset: 0; }
  .dw-fade { opacity: 1; }
  .pg-card:hover .pg-photo, .pg-card:focus-visible .pg-photo,
  .pg-card:hover .dw-plate, .pg-card:focus-visible .dw-plate { transform: none; }
}
`;
