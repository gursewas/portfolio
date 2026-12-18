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

/* ===== DETAIL ===== */
.pd {
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  --mono: 'IBM Plex Mono', monospace;
  position: fixed;
  inset: 0;
  z-index: 200;
  background: #fff;
  color: #000;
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
  background: rgba(255,255,255,0.92);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom: 1px solid rgba(0,0,0,0.06);
}
.pd-back {
  display: inline-flex; align-items: center; gap: 10px;
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  background: none; border: 0; cursor: pointer;
  padding: 8px 12px;
  margin-left: -12px;
  color: #000;
  transition: background 0.2s ease, color 0.2s ease;
}
.pd-back:hover { background: #000; color: #fff; }
.pd-bar-actions { display: flex; gap: 4px; }
.pd-icon {
  width: 40px; height: 40px;
  display: grid; place-items: center;
  border: 0;
  background: none;
  color: #000;
  cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease;
}
.pd-icon:hover { background: #000; color: #fff; }
.pd :focus-visible { outline: 1px solid #000; outline-offset: 3px; }

.pd-content { animation: pdContent 0.6s var(--ease); }
.pd-hero {
  position: relative;
  background: #000;
  height: clamp(360px, 62vh, 660px);
  overflow: hidden;
}
.pd-hero-plate { position: absolute; inset: 0; opacity: 0.7; }
.pd-hero::after {
  content: '';
  position: absolute; inset: 0;
  background: linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(0,0,0,0.85) 100%);
  pointer-events: none;
}
.pd-hero-text {
  position: absolute;
  z-index: 2;
  left: 0; right: 0; bottom: 0;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 32px 56px;
  color: #fff;
}
.pd-title {
  font-size: clamp(36px, 5.6vw, 76px);
  font-weight: 600;
  letter-spacing: -0.025em;
  line-height: 1;
  margin-bottom: 18px;
  max-width: 14ch;
}
.pd-tagline { font-size: clamp(16px, 1.5vw, 19px); line-height: 1.5; color: rgba(255,255,255,0.72); max-width: 600px; }

.pd-facts {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 32px;
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 32px;
  border-bottom: 1px solid #eee;
}
.pd-facts dt, .pd-meta dt {
  font-size: 11px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #999;
  margin-bottom: 8px;
}
.pd-facts dd { font-size: 15px; line-height: 1.5; }

.pd-body {
  max-width: 1200px;
  margin: 0 auto;
  padding: 104px 32px 40px;
  display: grid;
  grid-template-columns: 180px minmax(0, 1fr);
  gap: 88px;
}
.pd-toc {
  position: sticky;
  top: 120px;
  align-self: start;
  display: flex;
  flex-direction: column;
}
.pd-toc-link {
  font: inherit;
  text-align: left;
  background: none; border: 0; cursor: pointer;
  padding: 8px 0;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #bbb;
  transition: color 0.3s ease;
}
.pd-toc-link:hover, .pd-toc-link.is-active { color: #000; }

.pd-main { min-width: 0; }
.pd-sec { margin-bottom: 128px; scroll-margin-top: 96px; }
.pd-sec-head {
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #999;
  margin-bottom: 36px;
}
.pd-lead {
  font-size: clamp(22px, 2.3vw, 28px);
  line-height: 1.45;
  letter-spacing: -0.015em;
  margin-bottom: 28px;
  max-width: 30em;
}
.pd-text { font-size: 17px; line-height: 1.75; color: #444; max-width: 40em; }
.pd-mono {
  font-family: var(--mono);
  font-size: 11px;
  letter-spacing: 0.08em;
  color: #999;
}

.pd-challenges { list-style: none; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 48px; }
.pd-challenges h4, .pd-steps h4 { font-size: 17px; font-weight: 600; letter-spacing: -0.01em; margin-bottom: 10px; }
.pd-challenges p { font-size: 15px; line-height: 1.7; color: #666; }

.pd-steps { list-style: none; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 48px 56px; }
.pd-steps p { font-size: 15px; line-height: 1.7; color: #666; }

.pd-tabs {
  display: flex;
  gap: 28px;
  margin-bottom: 24px;
  overflow-x: auto;
  scrollbar-width: none;
}
.pd-tabs::-webkit-scrollbar { display: none; }
.pd-tab {
  font: inherit;
  white-space: nowrap;
  background: none;
  border: 0;
  border-bottom: 1px solid transparent;
  padding: 4px 0;
  font-size: 14px;
  color: #999;
  cursor: pointer;
  transition: color 0.25s ease, border-color 0.25s ease;
}
.pd-tab:hover { color: #000; }
.pd-tab.is-active { color: #000; border-bottom-color: #000; }
.pd-figure-plate {
  aspect-ratio: 16 / 10;
  border-radius: 4px;
  overflow: hidden;
  background: #070707;
  animation: pdContent 0.5s var(--ease);
}
.pd-figure figcaption {
  padding-top: 16px;
  font-size: 14px;
  line-height: 1.6;
  color: #777;
  max-width: 44em;
}

.pd-deliv { list-style: none; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 48px; }
.pd-deliv li {
  display: flex;
  align-items: baseline;
  gap: 20px;
  padding: 16px 0;
  border-bottom: 1px solid #eee;
  font-size: 15px;
}
.pd-deliv .pd-mono { width: 52px; flex: none; }
.pd-meta { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 48px; margin-top: 40px; }
.pd-meta dd { font-size: 15px; line-height: 1.6; color: #444; }

.pd-metrics { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 40px; margin-bottom: 40px; }
.pd-metric { display: flex; flex-direction: column; gap: 10px; }
.pd-metric-v {
  font-size: clamp(34px, 4vw, 48px);
  font-weight: 500;
  letter-spacing: -0.03em;
  line-height: 1;
  font-variant-numeric: tabular-nums;
}
.pd-metric-l { font-size: 14px; line-height: 1.5; color: #777; max-width: 22ch; }

.pd-outcomes { list-style: none; }
.pd-outcomes li {
  padding: 22px 0;
  border-bottom: 1px solid #eee;
  font-size: clamp(17px, 1.6vw, 20px);
  line-height: 1.5;
  letter-spacing: -0.01em;
}
.pd-outcomes li:first-child { border-top: 1px solid #eee; }
.pd-disclaimer {
  margin-top: 48px;
  font-family: var(--mono);
  font-size: 12px;
  line-height: 1.7;
  color: #999;
  max-width: 60ch;
}

.pd-next {
  font: inherit;
  width: 100%;
  border: 0;
  cursor: pointer;
  text-align: left;
  background: #000;
  color: #fff;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 380px);
  align-items: center;
  gap: 48px;
  padding: 88px max(32px, calc((100% - 1200px) / 2 + 32px));
}
.pd-next-text { display: flex; flex-direction: column; gap: 14px; }
.pd-next .pd-mono { color: rgba(255,255,255,0.5); text-transform: uppercase; }
.pd-next-title {
  display: inline-flex; align-items: center; gap: 20px;
  font-size: clamp(28px, 4vw, 52px);
  font-weight: 600;
  letter-spacing: -0.025em;
  line-height: 1.05;
}
.pd-next-title .pg-arrow { flex: none; transition: transform 0.5s var(--ease); }
.pd-next:hover .pd-next-title .pg-arrow { transform: translateX(8px); }
.pd-next-disc { font-size: 15px; color: rgba(255,255,255,0.5); }
.pd-next-plate {
  display: block;
  aspect-ratio: 16 / 10;
  border-radius: 4px;
  overflow: hidden;
  opacity: 0.8;
  transition: opacity 0.5s ease;
}
.pd-next:hover .pd-next-plate { opacity: 1; }
.pd-next:focus-visible { outline: 1px solid #fff; outline-offset: -8px; }

/* ===== MOTION ===== */
@keyframes pgFade { to { opacity: 1; } }
@keyframes pdIn { from { opacity: 0; transform: translateY(20px); } }
@keyframes pdOut { to { opacity: 0; transform: translateY(12px); } }
@keyframes pdContent { from { opacity: 0; } }

/* ===== RESPONSIVE ===== */
@media (max-width: 1100px) {
  .pd-facts { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .pd-body { grid-template-columns: 150px minmax(0, 1fr); gap: 56px; }
  .pd-challenges { grid-template-columns: 1fr; gap: 32px; }
}
@media (max-width: 900px) {
  .pd-body { grid-template-columns: minmax(0, 1fr); padding-top: 72px; }
  .pd-toc { display: none; }
  .pd-steps { grid-template-columns: 1fr; gap: 32px; }
  .pd-next { grid-template-columns: 1fr; gap: 32px; padding: 64px 32px; }
  .pd-next-plate { max-width: 380px; }
}
@media (max-width: 700px) {
  .pg-inner { padding: 72px 20px 112px; }
  .pg-head { margin-bottom: 56px; }
  .pg-filters { gap: 6px 22px; margin-bottom: 40px; }
  .pg-filter { font-size: 11px; }
  .pg-grid { grid-template-columns: minmax(0, 1fr); gap: 56px; }
  .pg-card-body { padding-top: 16px; }
  .pd-bar { padding: 0 16px; height: 56px; }
  .pd-back span { display: none; }
  .pd-back { margin-left: -8px; padding: 8px; }
  .pd-hero { height: clamp(360px, 64vh, 520px); }
  .pd-hero-text { padding: 0 20px 36px; }
  .pd-facts { grid-template-columns: repeat(2, minmax(0, 1fr)); padding: 32px 20px; gap: 24px; }
  .pd-body { padding: 56px 20px 24px; }
  .pd-sec { margin-bottom: 88px; }
  .pd-text { font-size: 16px; }
  .pd-deliv, .pd-meta { grid-template-columns: minmax(0, 1fr); }
  .pd-meta { gap: 24px; }
  .pd-metrics { grid-template-columns: minmax(0, 1fr); gap: 28px; }
  .pd-figure-plate { margin: 0 -20px; border-radius: 0; }
  .pd-next { padding: 56px 20px; }
}

@media (prefers-reduced-motion: reduce) {
  .pg *, .pd, .pd * { animation: none !important; transition-duration: 0.01ms !important; }
  .pg-head, .pg-card { opacity: 1 !important; }
  .dw-d { stroke-dasharray: none; stroke-dashoffset: 0; }
  .dw-fade { opacity: 1; }
}
`;
