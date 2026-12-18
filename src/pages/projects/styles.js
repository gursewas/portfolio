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
  padding: 140px 32px 160px;
}

/* ===== HEADER ===== */
.pg-head {
  max-width: 640px;
  margin-bottom: 96px;
  opacity: 0;
  animation: pgFade 0.9s var(--ease) 0.05s forwards;
}
.pg-title {
  font-size: 14px;
  font-weight: 500;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  margin-bottom: 32px;
}
.pg-lead {
  font-size: clamp(24px, 2.8vw, 34px);
  font-weight: 400;
  line-height: 1.35;
  letter-spacing: -0.015em;
  margin-bottom: 24px;
}
.pg-note {
  font-family: var(--mono);
  font-size: 12px;
  color: var(--muted);
}

/* ===== FILTERS ===== */
.pg-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 32px;
  margin-bottom: 56px;
}
.pg-filter {
  font: inherit;
  background: none;
  border: 0;
  padding: 4px 0;
  cursor: pointer;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: rgba(255,255,255,0.4);
  border-bottom: 1px solid transparent;
  transition: color 0.25s ease, border-color 0.25s ease;
}
.pg-filter:hover { color: #fff; }
.pg-filter.is-active { color: #fff; border-bottom-color: #fff; }
.pg-filter:focus-visible { outline: 1px solid #fff; outline-offset: 4px; }

/* ===== GRID ===== */
.pg-sr {
  position: absolute; width: 1px; height: 1px;
  overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap;
}
.pg-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 88px 40px;
}
.pg-card {
  display: block;
  color: inherit;
  text-decoration: none;
  outline: none;
  opacity: 0;
  animation: pgFade 0.7s var(--ease) forwards;
  animation-delay: calc(var(--i) * 60ms);
}
.pg-card-media {
  aspect-ratio: 16 / 10;
  border-radius: 4px;
  overflow: hidden;
  background: #0a0a0a;
}
.pg-card-media .dw-plate { transition: transform 1.2s var(--ease), opacity 0.6s ease; opacity: 0.82; }
.pg-card:hover .dw-plate,
.pg-card:focus-visible .dw-plate { transform: scale(1.03); opacity: 1; }
.pg-card:focus-visible .pg-card-media { outline: 1px solid #fff; outline-offset: 6px; }
.pg-card-body {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding-top: 20px;
}
.pg-card-title {
  font-size: 18px;
  font-weight: 500;
  letter-spacing: -0.005em;
}
.pg-card-disc {
  font-size: 13px;
  color: var(--muted);
  transition: color 0.3s ease;
}
.pg-card:hover .pg-card-disc { color: #fff; }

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

/* ===== DETAIL: single-column case study ===== */
.pd {
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  --muted: rgba(255,255,255,0.5);
  position: fixed;
  inset: 0;
  z-index: 200;
  background: #000;
  color: #fff;
  overflow-y: auto;
  overscroll-behavior: contain;
  outline: none;
  animation: pdIn 0.5s var(--ease);
}
.pd.is-closing { animation: pdOut 0.24s ease forwards; }
.pd-bar {
  position: sticky;
  top: 0;
  z-index: 10;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 32px;
  background: rgba(0,0,0,0.82);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
}
.pd-back {
  display: inline-flex; align-items: center; gap: 10px;
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  background: none; border: 0; cursor: pointer;
  padding: 8px 0;
  color: var(--muted);
  transition: color 0.2s ease;
}
.pd-back:hover { color: #fff; }
.pd-bar-actions { display: flex; gap: 4px; margin-right: -10px; }
.pd-icon {
  width: 40px; height: 40px;
  display: grid; place-items: center;
  border: 0;
  background: none;
  color: var(--muted);
  cursor: pointer;
  transition: color 0.2s ease;
}
.pd-icon:hover { color: #fff; }
.pd :focus-visible { outline: 1px solid #fff; outline-offset: 3px; }

.pd-content { animation: pdContent 0.6s var(--ease); }
.pd-intro, .pd-wrap {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 32px;
}
.pd-intro { padding-top: 96px; padding-bottom: 56px; }
.pd-title {
  font-size: clamp(40px, 6vw, 84px);
  font-weight: 500;
  letter-spacing: -0.03em;
  line-height: 1;
  margin-bottom: 24px;
  max-width: 13ch;
}
.pd-tagline {
  font-size: clamp(18px, 1.7vw, 22px);
  line-height: 1.5;
  color: rgba(255,255,255,0.72);
  max-width: 34em;
  margin-bottom: 28px;
}
.pd-meta {
  font-size: 13px;
  color: var(--muted);
  white-space: pre-wrap;
}
.pd-hero {
  max-width: 1440px;
  margin: 0 auto;
  aspect-ratio: 16 / 8;
  overflow: hidden;
  background: #070707;
}

.pd-block {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
  gap: 40px;
  padding: 112px 0 0;
}
.pd-label {
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--muted);
  padding-top: 6px;
}
.pd-prose { max-width: 40em; }
.pd-prose p, .pd-list li, .pd-scope dd {
  font-size: 17px;
  line-height: 1.75;
  color: rgba(255,255,255,0.72);
}
.pd-prose > * + * { margin-top: 24px; }
.pd-prose .pd-lead {
  font-size: clamp(21px, 2vw, 26px);
  line-height: 1.5;
  letter-spacing: -0.01em;
  color: #fff;
}
.pd-list { list-style: none; }
.pd-list li + li { margin-top: 16px; }
.pd-list strong { color: #fff; font-weight: 500; }
.pd-scope > div + div { margin-top: 20px; }
.pd-scope dt { font-size: 13px; color: var(--muted); margin-bottom: 2px; }

.pd-fig { margin-top: 112px; }
.pd-fig-plate {
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background: #070707;
}
.pd-fig figcaption {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
  gap: 40px;
  padding-top: 18px;
  font-size: 14px;
  line-height: 1.6;
  color: var(--muted);
}
.pd-fig figcaption span { color: #fff; }

.pd-disclaimer {
  margin-top: 96px;
  font-size: 13px;
  line-height: 1.7;
  color: rgba(255,255,255,0.4);
  max-width: 60ch;
}
.pd-next {
  font: inherit;
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  margin: 96px 0 0;
  padding: 56px 0 120px;
  background: none;
  border: 0;
  border-top: 1px solid rgba(255,255,255,0.12);
  color: #fff;
  text-align: left;
  cursor: pointer;
}
.pd-next-label {
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--muted);
}
.pd-next-title {
  display: inline-flex; align-items: center; gap: 16px;
  font-size: clamp(28px, 3.6vw, 48px);
  font-weight: 500;
  letter-spacing: -0.025em;
}
.pd-next-title .pg-arrow { transition: transform 0.5s var(--ease); }
.pd-next:hover .pd-next-title .pg-arrow { transform: translateX(8px); }

/* ===== MOTION ===== */
@keyframes pgFade { to { opacity: 1; } }
@keyframes pdIn { from { opacity: 0; transform: translateY(20px); } }
@keyframes pdOut { to { opacity: 0; transform: translateY(12px); } }
@keyframes pdContent { from { opacity: 0; } }

/* ===== RESPONSIVE ===== */
@media (max-width: 900px) {
  .pd-block, .pd-fig figcaption { grid-template-columns: minmax(0, 1fr); gap: 16px; }
  .pd-block { padding-top: 80px; }
  .pd-fig { margin-top: 80px; }
  .pd-hero { aspect-ratio: 16 / 10; }
}
@media (max-width: 700px) {
  .pg-inner { padding: 72px 20px 112px; }
  .pg-head { margin-bottom: 56px; }
  .pg-filters { gap: 6px 22px; margin-bottom: 40px; }
  .pg-filter { font-size: 11px; }
  .pg-grid { grid-template-columns: minmax(0, 1fr); gap: 56px; }
  .pg-card-body { padding-top: 16px; }
  .pd-bar { padding: 0 20px; height: 56px; }
  .pd-intro, .pd-wrap { padding-left: 20px; padding-right: 20px; }
  .pd-intro { padding-top: 56px; padding-bottom: 40px; }
  .pd-hero { aspect-ratio: 4 / 3; }
  .pd-block { padding-top: 64px; }
  .pd-prose p, .pd-list li, .pd-scope dd { font-size: 16px; }
  .pd-fig { margin: 64px -20px 0; }
  .pd-fig figcaption { padding: 14px 20px 0; }
  .pd-meta { white-space: normal; }
}

@media (prefers-reduced-motion: reduce) {
  .pg *, .pd, .pd * { animation: none !important; transition-duration: 0.01ms !important; }
  .pg-head, .pg-card { opacity: 1 !important; }
  .dw-d { stroke-dasharray: none; stroke-dashoffset: 0; }
  .dw-fade { opacity: 1; }
}
`;
