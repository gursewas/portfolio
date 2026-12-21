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
  padding: 112px 32px 160px;
}

/* ===== HEADER ===== */
.pg-head {
  max-width: 600px;
  margin-bottom: 80px;
}
.pg-title {
  font-size: clamp(32px, 4vw, 48px);
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 1.1;
  margin-bottom: 20px;
}
.pg-lead {
  font-size: 17px;
  line-height: 1.7;
  color: rgba(255,255,255,0.6);
}

/* ===== GRID ===== */
.pg-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 80px 40px;
}
.pg-card {
  display: block;
  color: inherit;
  text-decoration: none;
  outline: none;
}
.pg-card-media {
  position: relative;
  aspect-ratio: 16 / 10;
  border-radius: 4px;
  overflow: hidden;
  background: #0a0a0a;
}
.pg-card-media .dw-plate, .pg-card-media .pg-photo { transition: transform 1.2s var(--ease), opacity 0.6s ease; opacity: 0.82; }
.pg-card:hover .dw-plate, .pg-card:hover .pg-photo,
.pg-card:focus-visible .dw-plate, .pg-card:focus-visible .pg-photo { transform: scale(1.03); opacity: 1; }
.pg-card:focus-visible .pg-card-media { outline: 1px solid #fff; outline-offset: 6px; }
.pg-photo-label {
  position: absolute;
  left: 12px;
  bottom: 12px;
  padding: 4px 8px;
  border-radius: 2px;
  background: rgba(0,0,0,0.6);
  font-size: 11px;
  letter-spacing: 0.02em;
  color: rgba(255,255,255,0.8);
  pointer-events: none;
}
.pg-credits {
  margin-top: 120px;
  max-width: 60em;
  font-size: 12px;
  line-height: 1.7;
  color: rgba(255,255,255,0.4);
}
.pg-credits h2 {
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--muted);
  margin-bottom: 10px;
}
.pg-credits p { margin-bottom: 8px; }
.pg-credits ul { list-style: none; }
.pg-credits a { color: rgba(255,255,255,0.6); text-decoration: underline; text-underline-offset: 2px; }
.pg-credits a:hover { color: #fff; }
.pg-card-body { padding-top: 22px; max-width: 34em; }
.pg-card-title {
  font-size: 19px;
  font-weight: 500;
  letter-spacing: -0.005em;
  margin-bottom: 4px;
}
.pg-card-disc {
  font-size: 13px;
  color: var(--muted);
  margin-bottom: 12px;
}
.pg-card-desc {
  font-size: 15px;
  line-height: 1.65;
  color: rgba(255,255,255,0.7);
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
  font-size: clamp(36px, 5vw, 72px);
  font-weight: 500;
  letter-spacing: -0.03em;
  line-height: 1.04;
  margin-bottom: 24px;
  max-width: 18ch;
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

.pd-sources { list-style: none; }
.pd-sources li + li { margin-top: 10px; }
.pd-sources a {
  font-size: 17px;
  color: #fff;
  text-decoration: underline;
  text-decoration-color: rgba(255,255,255,0.3);
  text-underline-offset: 4px;
  transition: text-decoration-color 0.2s;
}
.pd-sources a:hover { text-decoration-color: #fff; }
.pd-sources a:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }
.pd-visually-hidden {
  position: absolute; width: 1px; height: 1px; overflow: hidden;
  clip: rect(0 0 0 0); white-space: nowrap;
}
.pg-photo { display: block; width: 100%; height: 100%; object-fit: cover; }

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
@keyframes pdIn { from { opacity: 0; transform: translateY(20px); } }
@keyframes pdOut { to { opacity: 0; transform: translateY(12px); } }
@keyframes pdContent { from { opacity: 0; } }

/* ===== RESPONSIVE ===== */
@media (max-width: 900px) {
  .pd-block { grid-template-columns: minmax(0, 1fr); gap: 16px; }
  .pd-block { padding-top: 80px; }
  .pd-hero { aspect-ratio: 16 / 10; }
}
@media (max-width: 700px) {
  .pg-inner { padding: 72px 20px 112px; }
  .pg-head { margin-bottom: 48px; }
  .pg-lead { font-size: 16px; }
  .pg-credits { margin-top: 80px; }
  .pg-grid { grid-template-columns: minmax(0, 1fr); gap: 56px; }
  .pg-card-body { padding-top: 18px; }
  .pd-bar { padding: 0 20px; height: 56px; }
  .pd-intro, .pd-wrap { padding-left: 20px; padding-right: 20px; }
  .pd-intro { padding-top: 56px; padding-bottom: 40px; }
  .pd-hero { aspect-ratio: 4 / 3; }
  .pd-block { padding-top: 64px; }
  .pd-prose p, .pd-list li, .pd-scope dd, .pd-sources a { font-size: 16px; }
  .pd-meta { white-space: normal; }
}

@media (prefers-reduced-motion: reduce) {
  .pg *, .pd, .pd * { animation: none !important; transition-duration: 0.01ms !important; }
  .dw-d { stroke-dasharray: none; stroke-dashoffset: 0; }
  .dw-fade { opacity: 1; }
}
`;
