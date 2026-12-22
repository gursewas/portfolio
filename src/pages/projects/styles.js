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
/* Hover and keyboard focus: the image brightens and eases in slightly. */
.pg-card-media .dw-plate, .pg-card-media .pg-photo {
  opacity: 0.82;
  transform: scale(1.001);
  transition: opacity 0.6s ease, transform 1.2s var(--ease);
}
.pg-card:hover .dw-plate, .pg-card:hover .pg-photo,
.pg-card:focus-visible .dw-plate, .pg-card:focus-visible .pg-photo { opacity: 1; transform: scale(1.03); }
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
/* "View project" sits in the image's lower corner over a light fade, so the
   title below keeps its width and wrapping. */
.pg-card-media::after {
  content: "";
  position: absolute;
  inset: 45% 0 0;
  background: linear-gradient(to bottom, rgba(0,0,0,0), rgba(0,0,0,0.45));
  opacity: 0;
  transition: opacity 0.6s ease;
  pointer-events: none;
}
.pg-card-cta {
  position: absolute;
  right: 18px;
  bottom: 16px;
  z-index: 1;
  display: inline-flex;
  gap: 8px;
  font-family: var(--mono);
  font-size: 11px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #fff;
  white-space: nowrap;
  opacity: 0;
  transform: translateX(-8px);
  transition: opacity 0.5s ease, transform 0.6s var(--ease);
  pointer-events: none;
}
.pg-card:hover .pg-card-media::after, .pg-card:focus-visible .pg-card-media::after { opacity: 1; }
.pg-card:hover .pg-card-cta, .pg-card:focus-visible .pg-card-cta { opacity: 1; transform: none; }
/* Touch screens have no hover: a quiet arrow beside each title instead. */
.pg-card-arrow { display: none; flex-shrink: 0; font-size: 17px; color: var(--muted); }
@media (hover: none) {
  .pg-card-arrow { display: inline; }
  .pg-card-cta, .pg-card-media::after { display: none; }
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
