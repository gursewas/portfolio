/* Project page: an editorial case-study template shared by every project. */
export const detailCss = `
.pd {
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  --muted: rgba(255,255,255,0.5);
  --body: rgba(255,255,255,0.72);
  --rule: rgba(255,255,255,0.12);
  position: fixed;
  inset: 0;
  z-index: 200;
  background: #000;
  color: #fff;
  overflow-y: auto;
  overscroll-behavior: contain;
  outline: none;
  animation: pdIn 0.45s var(--ease);
}
.pd.is-closing { animation: pdOut 0.24s ease forwards; }
.pd :focus-visible { outline: 1px solid #fff; outline-offset: 3px; }
.pd-visually-hidden {
  position: absolute; width: 1px; height: 1px; overflow: hidden;
  clip: rect(0 0 0 0); white-space: nowrap;
}

/* Bar: one quiet way back */
.pd-bar {
  position: sticky;
  top: 0;
  z-index: 10;
  height: 60px;
  display: flex;
  align-items: center;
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

.pd-content { animation: pdContent 0.5s var(--ease); }
.pd-head, .pd-wrap {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 32px;
}

/* 1. Header: compact, title first */
.pd-head { padding-top: 64px; padding-bottom: 40px; }
.pd-title {
  font-size: clamp(32px, 4.2vw, 56px);
  font-weight: 500;
  letter-spacing: -0.025em;
  line-height: 1.08;
  max-width: 22ch;
  margin-bottom: 18px;
}
.pd-kicker { font-size: 15px; color: var(--muted); }
.pd-hero { max-width: 1440px; margin: 0 auto 8px; }
.pd-hero img { display: block; width: 100%; height: auto; max-height: 72vh; object-fit: cover; }

/* 2. Project information: one compact row */
.pd-facts {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
  gap: 24px 32px;
  padding: 28px 0;
  border-top: 1px solid var(--rule);
  border-bottom: 1px solid var(--rule);
}
.pd-facts dt {
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--muted);
  margin-bottom: 6px;
}
.pd-facts dd { font-size: 15px; line-height: 1.5; color: #fff; }

/* Sections */
.pd-section {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
  gap: 40px;
  padding-top: 88px;
}
.pd-label {
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--muted);
  padding-top: 5px;
}
.pd-body { max-width: 40em; }
.pd-body p { font-size: 17px; line-height: 1.75; color: var(--body); }
.pd-body > * + * { margin-top: 20px; }
.pd-body .pd-lead {
  font-size: clamp(20px, 1.9vw, 24px);
  line-height: 1.5;
  letter-spacing: -0.01em;
  color: #fff;
}

/* 4. Scope: a plain technical list */
.pd-scope { list-style: none; }
.pd-scope.is-cols { columns: 2; column-gap: 40px; }
.pd-scope li {
  break-inside: avoid;
  font-size: 16px;
  line-height: 1.5;
  color: #fff;
  padding: 12px 0;
  border-top: 1px solid var(--rule);
}

/* 5. Roles: what I did, by kind of work */
.pd-roles { list-style: none; }
.pd-roles li + li { margin-top: 28px; }
.pd-roles h4 { font-size: 16px; font-weight: 500; color: #fff; margin-bottom: 6px; }
.pd-roles p { font-size: 16px; line-height: 1.7; color: var(--body); }

/* Figures: authentic drawings, maps and photos */
.pd-figs { margin-top: 56px; display: grid; gap: 40px; }
.pd-figs.is-multi { grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); align-items: start; }
.pd-fig { margin: 0; width: 100%; }
.pd-fig-btn {
  display: block;
  width: 100%;
  padding: 0;
  border: 0;
  background: #0a0a0a;
  cursor: zoom-in;
  overflow: hidden;
  border-radius: 2px;
}
.pd-fig-btn img { display: block; width: 100%; height: auto; transition: opacity 0.3s ease; }
.pd-fig-btn:hover img { opacity: 0.88; }
.pd-fig figcaption, .pd-zoom figcaption {
  margin-top: 12px;
  font-size: 13px;
  line-height: 1.6;
  color: var(--muted);
  max-width: 60em;
}
.pd-credit { color: rgba(255,255,255,0.38); white-space: nowrap; }
.pd-credit a { color: inherit; text-decoration: underline; text-underline-offset: 2px; }
.pd-credit a:hover { color: #fff; }

.pd-gallery { padding-top: 88px; }

/* Sources: one discreet line */
.pd-sources {
  margin-top: 88px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px 24px;
  font-size: 13px;
  color: var(--muted);
}
.pd-sources span {
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  padding-top: 2px;
}
.pd-sources a {
  color: var(--body);
  text-decoration: underline;
  text-decoration-color: rgba(255,255,255,0.3);
  text-underline-offset: 3px;
}
.pd-sources a:hover { color: #fff; text-decoration-color: #fff; }

/* 7. Previous / next */
.pd-nav {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px 40px;
  margin-top: 72px;
  padding: 40px 0 96px;
  border-top: 1px solid var(--rule);
}
.pd-nav button { font: inherit; background: none; border: 0; padding: 0; cursor: pointer; color: #fff; text-align: left; }
.pd-nav-link { display: flex; flex-direction: column; gap: 10px; }
.pd-nav-link.is-next { text-align: right; align-items: flex-end; }
.pd-nav-dir {
  display: inline-flex; align-items: center; gap: 8px;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--muted);
}
.pd-nav-title {
  font-size: clamp(18px, 1.8vw, 22px);
  font-weight: 500;
  letter-spacing: -0.01em;
  line-height: 1.3;
  max-width: 24ch;
  transition: color 0.2s ease;
}
.pd-nav-link:hover .pd-nav-title { color: rgba(255,255,255,0.7); }
.pd-nav-all {
  grid-column: 1 / -1;
  justify-self: center;
  font-size: 12px !important;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--muted) !important;
  padding: 8px 0 !important;
}
.pd-nav-all:hover { color: #fff !important; }

/* Enlarged image */
.pd-zoom {
  position: fixed;
  inset: 0;
  z-index: 20;
  display: grid;
  place-items: center;
  padding: 64px 32px 32px;
  background: rgba(0,0,0,0.985);
  cursor: zoom-out;
  animation: pdContent 0.25s ease;
}
.pd-zoom figure { margin: 0; cursor: default; max-width: 100%; }
.pd-zoom img {
  display: block;
  width: auto;
  height: auto;
  max-width: min(100%, 1600px);
  max-height: calc(100vh - 150px);
  margin: 0 auto;
}
.pd-zoom-close {
  position: absolute;
  top: 16px;
  right: 24px;
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  background: none;
  border: 0;
  padding: 8px;
  color: var(--muted);
  cursor: pointer;
}
.pd-zoom-close:hover { color: #fff; }

@keyframes pdIn { from { opacity: 0; transform: translateY(16px); } }
@keyframes pdOut { to { opacity: 0; transform: translateY(12px); } }
@keyframes pdContent { from { opacity: 0; } }

@media (max-width: 900px) {
  .pd-section { grid-template-columns: minmax(0, 1fr); gap: 16px; padding-top: 64px; }
  .pd-sources, .pd-gallery { margin-top: 64px; }
}
@media (max-width: 700px) {
  .pd-bar { padding: 0 20px; height: 56px; }
  .pd-head, .pd-wrap { padding-left: 20px; padding-right: 20px; }
  .pd-head { padding-top: 40px; padding-bottom: 28px; }
  .pd-facts { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px 24px; padding: 24px 0; }
  .pd-scope.is-cols { columns: 1; }
  .pd-body p, .pd-scope li { font-size: 16px; }
  .pd-figs { margin-top: 40px; gap: 32px; }
  .pd-nav { grid-template-columns: minmax(0, 1fr); padding-bottom: 72px; }
  .pd-nav-link.is-next { text-align: left; align-items: flex-start; }
  .pd-nav-all { justify-self: start; }
  .pd-zoom { padding: 56px 12px 16px; }
  .pd-sources span { flex-basis: 100%; }
}
@media (prefers-reduced-motion: reduce) {
  .pd, .pd * { animation: none !important; transition-duration: 0.01ms !important; }
}
`;
