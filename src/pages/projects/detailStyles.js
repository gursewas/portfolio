/*
 * Project page: a light, editorial case-study template shared by every project.
 * One 12-column grid: text and figures in an 8-column main column, project
 * information in a 3-column sidebar. Type does the work; no cards or effects.
 */
export const detailCss = `
@import url('https://fonts.googleapis.com/css2?family=Public+Sans:wght@300;400;500&display=swap');

.pd {
  --ink: #161616;
  --text: #3a3a3a;
  --muted: #74706b;
  --rule: #e4e1dc;
  --paper: #ffffff;
  --stone: #f4f2ee;
  --font: 'Public Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif;
  --gutter: 40px;
  --bar: 60px;
  position: fixed;
  inset: 0;
  z-index: 200;
  background: var(--paper);
  color: var(--ink);
  font-family: var(--font);
  font-weight: 300;
  overflow-y: auto;
  overscroll-behavior: contain;
  outline: none;
  animation: pdIn 0.3s ease;
}
.pd.is-closing { animation: pdOut 0.2s ease forwards; }
.pd :focus-visible { outline: 2px solid var(--ink); outline-offset: 3px; }
.pd ::selection { background: #e8e2d6; }
.pd-visually-hidden {
  position: absolute; width: 1px; height: 1px; overflow: hidden;
  clip: rect(0 0 0 0); white-space: nowrap;
}

/* Bar: plain text links */
.pd-bar {
  position: sticky;
  top: 0;
  z-index: 10;
  height: var(--bar);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 var(--gutter);
  background: rgba(255,255,255,0.96);
  border-bottom: 1px solid var(--rule);
}
.pd-bar-nav { display: flex; gap: 28px; }
.pd-textbtn {
  display: inline-flex; align-items: center; gap: 8px;
  font: inherit;
  font-size: 14px;
  font-weight: 400;
  color: var(--muted);
  background: none; border: 0; padding: 6px 0; cursor: pointer;
  transition: color 0.15s ease;
}
.pd-textbtn:hover { color: var(--ink); }

/* Shared measure: one 1200px column with fixed gutters */
.pd-head, .pd-foot {
  max-width: 1280px;
  margin: 0 auto;
  padding-left: var(--gutter);
  padding-right: var(--gutter);
}
.pd-layout, .pd-nav {
  width: calc(100% - 2 * var(--gutter));
  max-width: 1200px;
  margin-left: auto;
  margin-right: auto;
}

/* Header */
.pd-head { padding-top: 72px; padding-bottom: 56px; }
.pd-kicker { font-size: 14px; font-weight: 400; color: var(--muted); margin-bottom: 18px; }
.pd-title {
  font-size: clamp(34px, 4.4vw, 60px);
  font-weight: 300;
  letter-spacing: -0.02em;
  line-height: 1.08;
  color: var(--ink);
  max-width: 20ch;
}
.pd-hero { margin: 0 0 64px; }
.pd-hero img { display: block; width: 100%; height: auto; max-height: 78vh; object-fit: cover; }

/* Grid: sidebar right, main left */
.pd-layout {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  column-gap: 32px;
  padding-top: 40px;
  border-top: 1px solid var(--rule);
}
.pd-main { grid-column: 1 / span 8; grid-row: 1; min-width: 0; }
.pd-aside {
  grid-column: 10 / span 3;
  grid-row: 1;
  align-self: start;
  position: sticky;
  top: calc(var(--bar) + 32px);
}

/* Project information */
.pd-facts > div { padding: 0 0 18px; }
.pd-facts > div + div { padding-top: 18px; border-top: 1px solid var(--rule); }
.pd-facts dt { font-size: 13px; font-weight: 400; color: var(--muted); margin-bottom: 4px; }
.pd-facts dd { font-size: 15px; font-weight: 400; line-height: 1.5; color: var(--ink); }
.pd-sources { margin-top: 36px; }
.pd-sources h3 { font-size: 13px; font-weight: 400; color: var(--muted); margin-bottom: 8px; }
.pd-sources ul { list-style: none; }
.pd-sources li + li { margin-top: 6px; }
.pd-sources a, .pd-credit a {
  color: var(--ink);
  text-decoration: underline;
  text-decoration-color: #c9c4bc;
  text-underline-offset: 3px;
  transition: text-decoration-color 0.15s ease;
}
.pd-sources a { font-size: 14px; font-weight: 400; }
.pd-sources a:hover, .pd-credit a:hover { text-decoration-color: var(--ink); }

/* Main column text */
.pd-main p { font-size: 18px; line-height: 1.75; color: var(--text); max-width: 38em; }
.pd-overview > * + * { margin-top: 20px; }
.pd-overview .pd-lead {
  font-size: clamp(21px, 1.9vw, 25px);
  line-height: 1.55;
  font-weight: 300;
  color: var(--ink);
}
.pd-section { margin-top: 72px; }
.pd-h {
  font-size: 22px;
  font-weight: 400;
  letter-spacing: -0.005em;
  color: var(--ink);
  margin-bottom: 20px;
}

/* Scope: a hairline-ruled technical list */
.pd-scope { list-style: none; max-width: 44em; }
.pd-scope.is-cols { columns: 2; column-gap: 32px; }
.pd-scope li {
  break-inside: avoid;
  font-size: 16px;
  font-weight: 400;
  line-height: 1.5;
  color: var(--ink);
  padding: 11px 0;
  border-top: 1px solid var(--rule);
}

/* Roles: a short subhead per kind of work */
.pd-role + .pd-role { margin-top: 26px; }
.pd-role h4 { font-size: 17px; font-weight: 500; color: var(--ink); margin-bottom: 4px; }
.pd-role p { font-size: 17px; }

/* Figures: large, square-cornered, captioned */
.pd-figs { margin-top: 48px; display: grid; gap: 48px; }
.pd-fig { margin: 0; }
.pd-fig-btn {
  display: block;
  width: 100%;
  padding: 0;
  border: 0;
  background: var(--stone);
  cursor: zoom-in;
}
.pd-fig-btn img { display: block; width: 100%; height: auto; }
.pd-fig figcaption, .pd-zoom figcaption {
  margin-top: 12px;
  font-size: 13px;
  font-weight: 400;
  line-height: 1.6;
  color: var(--muted);
  max-width: 48em;
}
.pd-credit { white-space: nowrap; }
.pd-credit a { color: var(--muted); }

/* Previous / next */
.pd-nav {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 32px;
  margin-top: 112px;
  padding-top: 32px;
  padding-bottom: 32px;
  border-top: 1px solid var(--rule);
}
.pd-nav-link {
  display: flex; flex-direction: column; gap: 8px;
  font: inherit; background: none; border: 0; padding: 0; cursor: pointer; text-align: left;
}
.pd-nav-link.is-next { text-align: right; align-items: flex-end; }
.pd-nav-dir { font-size: 13px; font-weight: 400; color: var(--muted); }
.pd-nav-title {
  font-size: clamp(19px, 1.8vw, 24px);
  font-weight: 300;
  line-height: 1.3;
  color: var(--ink);
  max-width: 26ch;
  text-decoration: underline;
  text-decoration-color: transparent;
  text-underline-offset: 5px;
  transition: text-decoration-color 0.15s ease;
}
.pd-nav-link:hover .pd-nav-title { text-decoration-color: var(--ink); }
.pd-foot { padding-top: 8px; padding-bottom: 88px; }

/* Enlarged drawing */
.pd-zoom {
  position: fixed;
  inset: 0;
  z-index: 20;
  display: grid;
  place-items: center;
  padding: 64px 40px 32px;
  background: #fff;
  cursor: zoom-out;
}
.pd-zoom figure { margin: 0; cursor: default; max-width: 100%; }
.pd-zoom img {
  display: block;
  width: auto;
  height: auto;
  max-width: min(100%, 1600px);
  max-height: calc(100vh - 150px);
  margin: 0 auto;
  box-shadow: 0 0 0 1px var(--rule);
}
.pd-zoom-close {
  position: absolute;
  top: 16px;
  right: 32px;
  font: inherit;
  font-size: 14px;
  font-weight: 400;
  background: none;
  border: 0;
  padding: 6px;
  color: var(--muted);
  cursor: pointer;
}
.pd-zoom-close:hover { color: var(--ink); }

@keyframes pdIn { from { opacity: 0; } }
@keyframes pdOut { to { opacity: 0; } }

@media (max-width: 1024px) {
  .pd-layout { column-gap: 0; border-top: 0; padding-top: 0; }
  .pd-main { grid-column: 1 / span 12; grid-row: 2; }
  .pd-aside { grid-column: 1 / span 12; grid-row: 1; position: static; margin-bottom: 48px; }
  .pd-facts { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); column-gap: 32px; }
  .pd-facts > div, .pd-facts > div + div { padding: 14px 0; border-top: 1px solid var(--rule); }
  .pd-sources { margin-top: 20px; }
  .pd-sources ul { display: flex; flex-wrap: wrap; gap: 6px 24px; }
  .pd-sources li + li { margin-top: 0; }
}
@media (max-width: 700px) {
  .pd { --gutter: 20px; --bar: 54px; }
  .pd-bar-nav { gap: 20px; }
  .pd-head { padding-top: 44px; padding-bottom: 36px; }
  .pd-facts { grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 20px; }
  .pd-main p, .pd-role p { font-size: 17px; }
  .pd-section { margin-top: 56px; }
  .pd-scope.is-cols { columns: 1; }
  .pd-figs { margin-top: 36px; gap: 36px; }
  .pd-fig, .pd-fig + .pd-fig { margin-left: calc(-1 * var(--gutter)); margin-right: calc(-1 * var(--gutter)); }
  .pd-fig figcaption { padding: 0 var(--gutter); }
  .pd-nav { grid-template-columns: minmax(0, 1fr); gap: 24px; }
  .pd-nav { margin-top: 80px; }
  .pd-nav-link.is-next { text-align: left; align-items: flex-start; }
  .pd-foot { padding-bottom: 64px; }
  .pd-zoom { padding: 56px 12px 16px; }
}
@media (prefers-reduced-motion: reduce) {
  .pd, .pd * { animation: none !important; transition-duration: 0.01ms !important; }
}
`;
