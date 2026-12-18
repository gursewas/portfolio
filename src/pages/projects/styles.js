/*
 * Styles for the Projects gallery and detail view. Rendered in a <style>
 * tag like the rest of the site. Tokens match App.jsx: black and white,
 * system sans for text, IBM Plex Mono for labels, uppercase tracked
 * headings, and the cubic-bezier(0.16, 1, 0.3, 1) ease used for site motion.
 */
export const css = `
.pg {
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  --mono: 'IBM Plex Mono', monospace;
  --line: rgba(255,255,255,0.1);
  --muted: rgba(255,255,255,0.56);
  --faint: rgba(255,255,255,0.34);
  --water: #8fb8cf;
  background: #000;
  color: #fff;
}

/* ===== HERO ===== */
.pg-hero {
  position: relative;
  overflow: hidden;
  padding: 120px 24px 72px;
  border-bottom: 1px solid var(--line);
}
.pg-hero-grid {
  position: absolute; inset: 0;
  background-image:
    linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px);
  background-size: 100px 104px;
  mask-image: radial-gradient(ellipse 70% 90% at 50% 0%, #000 30%, transparent 75%);
  -webkit-mask-image: radial-gradient(ellipse 70% 90% at 50% 0%, #000 30%, transparent 75%);
  opacity: 0;
  animation: pgFade 1.2s var(--ease) 0.1s forwards;
}
.pg-hero-inner {
  position: relative;
  max-width: 1200px;
  margin: 0 auto;
}
.pg-hero-inner > * {
  opacity: 0;
  transform: translateY(24px);
  animation: pgRise 0.9s var(--ease) forwards;
}
.pg-hero-inner > :nth-child(2) { animation-delay: 0.08s; }
.pg-hero-inner > :nth-child(3) { animation-delay: 0.16s; }
.pg-hero-inner > :nth-child(4) { animation-delay: 0.24s; }
.pg-hero-inner > :nth-child(5) { animation-delay: 0.32s; }
.pg-eyebrow {
  font-family: var(--mono);
  font-size: 12px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted);
  margin-bottom: 20px;
}
.pg-title {
  font-size: clamp(44px, 9vw, 120px);
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  line-height: 0.95;
  margin-bottom: 28px;
}
.pg-lead {
  max-width: 620px;
  font-size: clamp(17px, 1.6vw, 21px);
  line-height: 1.6;
  color: rgba(255,255,255,0.72);
  margin-bottom: 48px;
}
.pg-stats {
  display: flex;
  gap: 56px;
  margin-bottom: 48px;
}
.pg-stats dt {
  font-family: var(--mono);
  font-size: 11px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--faint);
  margin-bottom: 6px;
}
.pg-stats dd {
  font-size: 32px;
  font-weight: 600;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
}
.pg-note {
  display: flex;
  gap: 12px;
  align-items: flex-start;
  max-width: 640px;
  font-family: var(--mono);
  font-size: 12px;
  line-height: 1.7;
  color: var(--muted);
  padding-top: 20px;
  border-top: 1px solid var(--line);
}
.pg-note-mark {
  flex: none;
  width: 18px; height: 18px;
  border: 1px solid var(--faint);
  border-radius: 50%;
  display: grid; place-items: center;
  font-size: 10px;
  margin-top: 1px;
}

/* ===== FILTER BAR ===== */
.pg-bar {
  position: sticky;
  top: var(--hdr, 84px);
  z-index: 40;
  background: rgba(0,0,0,0.86);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--line);
}
.pg-bar-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}
.pg-filters {
  display: flex;
  gap: 4px;
  overflow-x: auto;
  scrollbar-width: none;
  margin: 0 -8px;
}
.pg-filters::-webkit-scrollbar { display: none; }
.pg-filter, .pg-view {
  font: inherit;
  background: none;
  border: 0;
  color: var(--muted);
  cursor: pointer;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  white-space: nowrap;
  position: relative;
  transition: color 0.25s ease;
}
.pg-filter { padding: 22px 8px; }
.pg-filter sup {
  font-family: var(--mono);
  font-size: 9px;
  letter-spacing: 0;
  margin-left: 3px;
  color: var(--faint);
}
.pg-filter::after {
  content: '';
  position: absolute;
  left: 8px; right: 8px; bottom: -1px;
  height: 1px;
  background: #fff;
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.45s var(--ease);
}
.pg-filter:hover, .pg-view:hover { color: #fff; }
.pg-filter.is-active { color: #fff; }
.pg-filter.is-active::after { transform: scaleX(1); }
.pg-views { display: flex; gap: 4px; flex: none; }
.pg-view {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border: 1px solid transparent;
}
.pg-view svg { fill: none; stroke: currentColor; stroke-width: 1.2; }
.pg-view.is-active { color: #000; background: #fff; }

/* ===== GRID ===== */
.pg-body {
  max-width: 1200px;
  margin: 0 auto;
  padding: 64px 24px 140px;
  min-height: 60vh;
}
.pg-sr {
  position: absolute; width: 1px; height: 1px;
  overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap;
}
.pg-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 72px 32px;
}
.pg-card {
  display: block;
  color: inherit;
  text-decoration: none;
  outline: none;
  opacity: 0;
  transform: translateY(28px);
  animation: pgRise 0.8s var(--ease) forwards;
  animation-delay: calc(var(--i) * 70ms);
}
.pg-card-media {
  position: relative;
  aspect-ratio: 16 / 10;
  border-radius: 14px;
  overflow: hidden;
  background: #070707;
  border: 1px solid var(--line);
  transition: transform 0.6s var(--ease), border-color 0.4s ease, box-shadow 0.6s var(--ease);
}
.pg-card-media .dw-plate {
  transition: transform 1.4s var(--ease);
}
.pg-card:hover .pg-card-media,
.pg-card:focus-visible .pg-card-media {
  transform: translateY(-6px);
  border-color: rgba(255,255,255,0.28);
  box-shadow: 0 30px 60px -30px rgba(0,0,0,0.9), 0 0 0 1px rgba(255,255,255,0.04);
}
.pg-card:hover .dw-plate,
.pg-card:focus-visible .dw-plate { transform: scale(1.045); }
.pg-card:focus-visible .pg-card-media { outline: 2px solid #fff; outline-offset: 4px; }
.pg-chip {
  position: absolute;
  top: 14px; left: 14px;
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(255,255,255,0.8);
  padding: 5px 9px;
  background: rgba(0,0,0,0.7);
  border: 1px solid rgba(255,255,255,0.16);
  border-radius: 999px;
  backdrop-filter: blur(6px);
}
.pg-card-cta {
  position: absolute;
  right: 14px; bottom: 14px;
  display: inline-flex; align-items: center; gap: 8px;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #000;
  background: #fff;
  padding: 9px 14px;
  border-radius: 999px;
  opacity: 0;
  transform: translateY(10px);
  transition: opacity 0.35s ease, transform 0.5s var(--ease);
}
.pg-card:hover .pg-card-cta,
.pg-card:focus-visible .pg-card-cta { opacity: 1; transform: none; }
.pg-card-body { padding-top: 22px; }
.pg-card-meta {
  display: flex;
  align-items: center;
  gap: 12px;
  font-family: var(--mono);
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--faint);
  margin-bottom: 12px;
}
.pg-rule {
  width: 20px; height: 1px;
  background: currentColor;
  transition: width 0.5s var(--ease);
}
.pg-card:hover .pg-rule { width: 40px; }
.pg-card-title {
  font-size: 22px;
  font-weight: 600;
  letter-spacing: -0.01em;
  line-height: 1.25;
  margin-bottom: 10px;
}
.pg-card-tag {
  font-size: 15px;
  line-height: 1.6;
  color: var(--muted);
  margin-bottom: 18px;
  max-width: 46ch;
}
.pg-card-foot {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  font-family: var(--mono);
  font-size: 11px;
  letter-spacing: 0.06em;
  color: var(--faint);
  padding-top: 14px;
  border-top: 1px solid var(--line);
}

/* Featured project: full-width editorial row */
.pg-card.is-feature {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: minmax(0, 1.65fr) minmax(0, 1fr);
  gap: 56px;
  align-items: end;
}
.pg-card.is-feature .pg-card-body { padding: 0 0 8px; }
.pg-card.is-feature .pg-card-title { font-size: clamp(28px, 3.2vw, 44px); letter-spacing: -0.02em; margin-bottom: 18px; }
.pg-card.is-feature .pg-card-tag { font-size: 17px; }

/* ===== INDEX ===== */
.pg-index { position: relative; }
.pg-index-head,
.pg-row {
  display: grid;
  grid-template-columns: 64px minmax(0, 1.5fr) minmax(0, 1.2fr) minmax(0, 1fr) 64px 24px;
  gap: 24px;
  align-items: center;
}
.pg-index-head {
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--faint);
  padding-bottom: 16px;
  border-bottom: 1px solid var(--line);
}
.pg-row {
  color: inherit;
  text-decoration: none;
  padding: 28px 0;
  border-bottom: 1px solid var(--line);
  opacity: 0;
  animation: pgFade 0.6s var(--ease) forwards;
  animation-delay: calc(var(--i) * 45ms);
  transition: color 0.3s ease, padding 0.5s var(--ease);
}
.pg-row.is-dim { color: rgba(255,255,255,0.32); }
.pg-row:hover, .pg-row:focus-visible { padding-left: 12px; outline: none; }
.pg-row:focus-visible .pg-row-title { text-decoration: underline; text-underline-offset: 6px; }
.pg-row-num, .pg-row-loc, .pg-row-year {
  font-family: var(--mono);
  font-size: 12px;
  letter-spacing: 0.06em;
  color: inherit;
  opacity: 0.6;
}
.pg-row-title { font-size: clamp(18px, 2vw, 24px); font-weight: 600; letter-spacing: -0.01em; }
.pg-row-cat { font-size: 14px; opacity: 0.7; }
.pg-row-go { justify-self: end; transition: transform 0.5s var(--ease); }
.pg-row:hover .pg-row-go { transform: translateX(6px); }
.pg-preview {
  position: fixed;
  top: 0; left: 0;
  width: 360px;
  aspect-ratio: 16 / 10;
  pointer-events: none;
  z-index: 60;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid rgba(255,255,255,0.2);
  box-shadow: 0 40px 80px -20px rgba(0,0,0,0.9);
  background: #070707;
  opacity: 0;
  scale: 0.92;
  transition: opacity 0.3s ease, scale 0.5s var(--ease);
}
.pg-preview.is-on { opacity: 1; scale: 1; }
.pg-preview-item { position: absolute; inset: 0; opacity: 0; transition: opacity 0.3s ease; }
.pg-preview-item.is-on { opacity: 1; }
@media (hover: none) { .pg-preview { display: none; } }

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
/* Draw-in: elements with pathLength=1 trace themselves when the plate enters view */
.dw-d { stroke-dasharray: 1; stroke-dashoffset: 1; transition: stroke-dashoffset 2.4s var(--ease, ease); }
.dw-d2 { transition-delay: 0.5s; }
.is-drawn .dw-d { stroke-dashoffset: 0; }
.dw-fade { opacity: 0; transition: opacity 1.6s ease 0.1s; }
.dw-fade2 { transition-delay: 0.5s; }
.is-drawn .dw-fade { opacity: 1; }
/* Card plates: annotations stay hidden until hover, like lifting tracing paper */
.dw-card .dw-t:not(.dw-keep) { opacity: 0; transition: opacity 0.5s ease; }
.dw-card .dw-legend { opacity: 0; transition: opacity 0.5s ease; }
.pg-card:hover .dw-card .dw-t,
.pg-card:focus-visible .dw-card .dw-t,
.pg-card:hover .dw-card .dw-legend,
.pg-card:focus-visible .dw-card .dw-legend { opacity: 1; }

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
  animation: pdIn 0.55s var(--ease);
  outline: none;
}
.pd.is-closing { animation: pdOut 0.24s ease forwards; }
.pd-bar {
  position: sticky;
  top: 0;
  z-index: 10;
  height: 64px;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  padding: 0 32px;
  background: rgba(255,255,255,0.9);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom: 1px solid rgba(0,0,0,0.06);
}
.pd-back {
  justify-self: start;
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
.pd-count {
  font-family: var(--mono);
  font-size: 12px;
  letter-spacing: 0.1em;
  font-variant-numeric: tabular-nums;
}
.pd-count i { font-style: normal; color: #bbb; margin: 0 4px; }
.pd-bar-actions { justify-self: end; display: flex; gap: 8px; }
.pd-icon {
  width: 40px; height: 40px;
  display: grid; place-items: center;
  border: 1px solid #e5e5e5;
  border-radius: 50%;
  background: #fff;
  color: #000;
  cursor: pointer;
  transition: background 0.25s ease, color 0.25s ease, border-color 0.25s ease, transform 0.4s var(--ease);
}
.pd-icon:hover { background: #000; color: #fff; border-color: #000; }
.pd-icon:active { transform: scale(0.94); }
.pd :focus-visible { outline: 2px solid #000; outline-offset: 3px; }

.pd-content { animation: pdContent 0.7s var(--ease); }
.pd-hero {
  position: relative;
  background: #000;
  height: clamp(360px, 64vh, 680px);
  overflow: hidden;
}
.pd-hero-plate { position: absolute; inset: 0; opacity: 0.8; }
.pd-hero-plate .dw-plate { animation: pdZoom 2.4s var(--ease); }
.pd-hero::after {
  content: '';
  position: absolute; inset: 0;
  background: linear-gradient(180deg, rgba(0,0,0,0) 35%, rgba(0,0,0,0.88) 100%);
  pointer-events: none;
}
.pd-hero-text {
  position: absolute;
  z-index: 2;
  left: 0; right: 0; bottom: 0;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 32px 48px;
  color: #fff;
}
.pd-chips { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 18px; }
.pd-chip {
  font-family: var(--mono);
  font-size: 11px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  padding: 6px 12px;
  border-radius: 999px;
  background: #fff;
  color: #000;
}
.pd-chip.is-outline { background: rgba(0,0,0,0.4); color: #fff; border: 1px solid rgba(255,255,255,0.35); }
.pd-title {
  font-size: clamp(36px, 6vw, 84px);
  font-weight: 600;
  letter-spacing: -0.025em;
  line-height: 1;
  margin-bottom: 16px;
  max-width: 14ch;
}
.pd-tagline { font-size: clamp(16px, 1.6vw, 20px); line-height: 1.5; color: rgba(255,255,255,0.75); max-width: 640px; }

.pd-facts {
  max-width: 1200px;
  margin: 0 auto;
  padding: 36px 32px;
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 28px;
  border-bottom: 1px solid #eee;
}
.pd-facts dt {
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #999;
  margin-bottom: 8px;
}
.pd-facts dd { font-size: 14px; line-height: 1.5; font-weight: 500; }

.pd-body {
  max-width: 1200px;
  margin: 0 auto;
  padding: 96px 32px 40px;
  display: grid;
  grid-template-columns: 200px minmax(0, 1fr);
  gap: 80px;
}
.pd-toc {
  position: sticky;
  top: 112px;
  align-self: start;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.pd-toc-link {
  font: inherit;
  text-align: left;
  background: none; border: 0; cursor: pointer;
  display: flex; align-items: center; gap: 14px;
  padding: 9px 0;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #b5b5b5;
  transition: color 0.3s ease;
}
.pd-toc-link span {
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: 0.04em;
  position: relative;
  padding-right: 0;
  transition: padding 0.5s var(--ease);
}
.pd-toc-link span::after {
  content: '';
  position: absolute;
  right: -2px; top: 50%;
  width: 0; height: 1px;
  background: currentColor;
  transition: width 0.5s var(--ease);
}
.pd-toc-link:hover { color: #000; }
.pd-toc-link.is-active { color: #000; }
.pd-toc-link.is-active span { padding-right: 26px; }
.pd-toc-link.is-active span::after { width: 18px; }

.pd-main { min-width: 0; }
.pd-sec { margin-bottom: 120px; scroll-margin-top: 96px; }
.pd-sec-head { display: flex; align-items: center; gap: 16px; margin-bottom: 40px; }
.pd-sec-num { font-family: var(--mono); font-size: 12px; color: #bbb; }
.pd-sec-head h3 {
  font-size: 14px;
  font-weight: 500;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  white-space: nowrap;
}
.pd-sec-line { flex: 1; height: 1px; background: #e5e5e5; }
.pd-lead {
  font-size: clamp(22px, 2.4vw, 30px);
  line-height: 1.45;
  letter-spacing: -0.015em;
  margin-bottom: 28px;
  max-width: 30em;
}
.pd-text { font-size: 17px; line-height: 1.75; color: #444; max-width: 40em; }
.pd-mono {
  font-family: var(--mono);
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #999;
}

.pd-challenges { list-style: none; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 40px; }
.pd-challenges li { border-top: 1px solid #000; padding-top: 20px; }
.pd-challenges h4 { font-size: 18px; font-weight: 600; letter-spacing: -0.01em; margin: 14px 0 10px; }
.pd-challenges p { font-size: 15px; line-height: 1.7; color: #666; }

.pd-steps { list-style: none; position: relative; padding-left: 36px; }
.pd-steps::before { content: ''; position: absolute; left: 4px; top: 8px; bottom: 8px; width: 1px; background: #e5e5e5; }
.pd-steps li { position: relative; padding-bottom: 40px; max-width: 40em; }
.pd-steps li:last-child { padding-bottom: 0; }
.pd-step-node {
  position: absolute;
  left: -36px; top: 4px;
  width: 9px; height: 9px;
  border-radius: 50%;
  background: #fff;
  border: 1px solid #000;
  transition: background 0.3s ease, transform 0.4s var(--ease);
}
.pd-steps li:hover .pd-step-node { background: #000; transform: scale(1.3); }
.pd-steps h4 { font-size: 20px; font-weight: 600; letter-spacing: -0.01em; margin: 8px 0 8px; }
.pd-steps p { font-size: 16px; line-height: 1.7; color: #555; }

.pd-tabs {
  display: flex;
  gap: 4px;
  margin-bottom: 20px;
  overflow-x: auto;
  scrollbar-width: none;
}
.pd-tabs::-webkit-scrollbar { display: none; }
.pd-tab {
  font: inherit;
  display: inline-flex; align-items: center; gap: 10px;
  white-space: nowrap;
  background: none;
  border: 1px solid #e5e5e5;
  border-radius: 999px;
  padding: 9px 16px;
  font-size: 13px;
  color: #555;
  cursor: pointer;
  transition: background 0.25s ease, color 0.25s ease, border-color 0.25s ease;
}
.pd-tab:hover { border-color: #000; color: #000; }
.pd-tab.is-active { background: #000; color: #fff; border-color: #000; }
.pd-tab-code { font-family: var(--mono); font-size: 10px; letter-spacing: 0.08em; opacity: 0.6; }
.pd-figure-plate {
  aspect-ratio: 16 / 10;
  border-radius: 16px;
  overflow: hidden;
  background: #070707;
  animation: pdContent 0.6s var(--ease);
}
.pd-figure figcaption {
  display: flex;
  justify-content: space-between;
  gap: 32px;
  padding-top: 16px;
  font-size: 14px;
  line-height: 1.6;
  color: #666;
}
.pd-figure figcaption b { color: #000; font-weight: 600; margin-right: 6px; }
.pd-figure-meta {
  flex: none;
  font-family: var(--mono);
  font-size: 11px;
  letter-spacing: 0.06em;
  color: #aaa;
  text-transform: uppercase;
}

.pd-deliv { list-style: none; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 48px; }
.pd-deliv li {
  display: flex;
  align-items: baseline;
  gap: 20px;
  padding: 18px 0;
  border-bottom: 1px solid #eee;
  font-size: 15px;
  transition: padding 0.4s var(--ease);
}
.pd-deliv li:hover { padding-left: 8px; }
.pd-deliv .pd-mono { width: 56px; flex: none; }

.pd-metrics { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); margin-bottom: 40px; }
.pd-metric { padding: 8px 28px 8px 0; display: flex; flex-direction: column; gap: 10px; }
.pd-metric + .pd-metric { padding-left: 28px; border-left: 1px solid #e5e5e5; }
.pd-metric-v {
  font-size: clamp(36px, 4.4vw, 56px);
  font-weight: 600;
  letter-spacing: -0.035em;
  line-height: 1;
  font-variant-numeric: tabular-nums;
}
.pd-metric-l { font-size: 14px; line-height: 1.5; color: #777; max-width: 22ch; }
.pd-tags { list-style: none; display: flex; flex-wrap: wrap; gap: 8px; margin-top: 28px; }
.pd-tags li {
  font-family: var(--mono);
  font-size: 12px;
  padding: 6px 14px;
  border: 1px solid #e5e5e5;
  color: #666;
}

.pd-outcomes { list-style: none; }
.pd-outcomes li {
  display: grid;
  grid-template-columns: 72px 1fr;
  gap: 24px;
  align-items: baseline;
  padding: 28px 0;
  border-bottom: 1px solid #eee;
}
.pd-outcomes li:first-child { border-top: 1px solid #eee; }
.pd-out-n { font-size: 36px; font-weight: 600; letter-spacing: -0.03em; color: #d4d4d4; }
.pd-outcomes p { font-size: clamp(18px, 1.8vw, 22px); line-height: 1.45; letter-spacing: -0.01em; }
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
  grid-template-columns: minmax(0, 1fr) minmax(0, 420px);
  align-items: center;
  gap: 48px;
  padding: 80px max(32px, calc((100% - 1200px) / 2 + 32px));
}
.pd-next-text { display: flex; flex-direction: column; gap: 16px; }
.pd-next .pd-mono { color: rgba(255,255,255,0.5); }
.pd-next-title {
  display: inline-flex; align-items: center; gap: 20px;
  font-size: clamp(30px, 4.4vw, 60px);
  font-weight: 600;
  letter-spacing: -0.025em;
  line-height: 1.05;
}
.pd-next-title .pg-arrow { flex: none; transition: transform 0.6s var(--ease); }
.pd-next:hover .pd-next-title .pg-arrow { transform: translateX(10px); }
.pd-next-disc { font-size: 15px; color: rgba(255,255,255,0.55); }
.pd-next-plate {
  display: block;
  aspect-ratio: 16 / 10;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid rgba(255,255,255,0.14);
  transition: transform 0.8s var(--ease);
}
.pd-next:hover .pd-next-plate { transform: scale(1.03); }
.pd-next:focus-visible { outline: 2px solid #fff; outline-offset: -6px; }

/* ===== MOTION ===== */
@keyframes pgRise { to { opacity: 1; transform: none; } }
@keyframes pgFade { to { opacity: 1; } }
@keyframes pdIn { from { opacity: 0; transform: translateY(28px); } }
@keyframes pdOut { to { opacity: 0; transform: translateY(16px); } }
@keyframes pdContent { from { opacity: 0; } }
@keyframes pdZoom { from { transform: scale(1.08); } }

/* ===== RESPONSIVE ===== */
@media (max-width: 1100px) {
  .pg-filters {
    mask-image: linear-gradient(90deg, #000 85%, transparent);
    -webkit-mask-image: linear-gradient(90deg, #000 85%, transparent);
    padding-right: 32px;
  }
  .pg-grid { grid-template-columns: repeat(2, 1fr); gap: 56px 28px; }
  .pd-facts { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .pd-body { grid-template-columns: 160px minmax(0, 1fr); gap: 48px; }
  .pd-challenges { grid-template-columns: 1fr; gap: 28px; }
}
@media (max-width: 900px) {
  .pg-card.is-feature { grid-template-columns: 1fr; gap: 0; }
  .pg-card.is-feature .pg-card-body { padding-top: 22px; }
  .pg-index-head, .pg-row { grid-template-columns: 48px minmax(0, 1.4fr) minmax(0, 1fr) 24px; }
  .pg-index-head span:nth-child(4), .pg-index-head span:nth-child(5),
  .pg-row-loc, .pg-row-year { display: none; }
  .pd-body { grid-template-columns: minmax(0, 1fr); padding-top: 64px; }
  .pd-toc { display: none; }
  .pd-next { grid-template-columns: 1fr; gap: 32px; padding: 64px 32px; }
  .pd-next-plate { max-width: 420px; }
}
@media (max-width: 700px) {
  .pg-hero { padding: 72px 16px 48px; }
  .pg-stats { gap: 32px; }
  .pg-stats dd { font-size: 26px; }
  .pg-bar-inner { padding: 0 16px; gap: 12px; }
  .pg-filter { padding: 18px 8px; font-size: 11px; }
  .pg-view span { display: none; }
  .pg-view { padding: 8px; }
  .pg-body { padding: 40px 16px 96px; }
  .pg-grid { grid-template-columns: 1fr; gap: 48px; }
  .pg-card-title { font-size: 20px; }
  .pg-card-cta { opacity: 1; transform: none; padding: 7px 11px; font-size: 10px; }
  .pg-index-head { display: none; }
  .pg-row { grid-template-columns: 36px minmax(0, 1fr) 20px; gap: 12px; padding: 22px 0; }
  .pg-row-cat { display: none; }
  .pd-bar { padding: 0 16px; height: 56px; }
  .pd-back span { display: none; }
  .pd-back { margin-left: -8px; padding: 8px; }
  .pd-icon { width: 36px; height: 36px; }
  .pd-hero { height: clamp(380px, 70vh, 560px); }
  .pd-hero-text { padding: 0 16px 32px; }
  .pd-facts { grid-template-columns: repeat(2, minmax(0, 1fr)); padding: 28px 16px; gap: 22px; }
  .pd-body { padding: 56px 16px 24px; }
  .pd-sec { margin-bottom: 80px; }
  .pd-sec-head { margin-bottom: 28px; }
  .pd-text { font-size: 16px; }
  .pd-deliv { grid-template-columns: 1fr; }
  .pd-metrics { grid-template-columns: 1fr; gap: 24px; }
  .pd-metric, .pd-metric + .pd-metric { padding: 0 0 24px; border-left: 0; border-bottom: 1px solid #eee; }
  .pd-figure-plate { border-radius: 10px; margin: 0 -16px; border-radius: 0; }
  .pd-figure figcaption { flex-direction: column; gap: 6px; }
  .pd-outcomes li { grid-template-columns: 48px 1fr; gap: 16px; }
  .pd-out-n { font-size: 26px; }
  .pd-next { padding: 56px 16px; }
}

@media (prefers-reduced-motion: reduce) {
  .pg *, .pd, .pd * { animation: none !important; transition-duration: 0.01ms !important; }
  .pg-hero-grid, .pg-hero-inner > *, .pg-card, .pg-row { opacity: 1 !important; transform: none !important; }
  .dw-d { stroke-dasharray: none; stroke-dashoffset: 0; }
  .dw-fade { opacity: 1; }
}
`;
