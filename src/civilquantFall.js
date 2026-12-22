/*
 * "Freefall" hand-off from the About Me CivilQuant.ai card to https://civilquant.ai/.
 *
 * On a plain click the portfolio tilts, falls upward and recedes in 3D while
 * CivilQuant's 80px engineering grid streaks past and decelerates into place.
 * The CivilQuant mark rises out of the depth and settles centred with an
 * "Entering civilquant.ai" line, then the browser navigates normally (same
 * tab, so Back returns here). civilquant.ai opens on this exact frame and
 * continues the arrival (see its ArrivalHandoff component).
 *
 * Normal link behaviour is kept: modifier and middle clicks, "open in new
 * tab", and no-JS clicks all follow the href. Reduced motion gets a short
 * fade. The overlay never strands the visitor: Escape cancels before
 * navigation, a slow load offers "Stay here", and a bfcache Back restores
 * the page.
 */

const NAV_AT = 1350; // ms: when the browser starts loading civilquant.ai
const NAV_AT_REDUCED = 420;
const SLOW_AFTER = 6000; // ms after navigating before offering "Stay here"

// Easing: accelerate like a fall, then a long controlled deceleration.
const EASE_OUT = "cubic-bezier(0.16, 1, 0.3, 1)";
const EASE_FALL = "cubic-bezier(0.55, 0, 0.85, 0.35)";
const EASE_FALL_AND_LAND = "cubic-bezier(0.5, 0, 0.12, 1)";

let running = false;
let prefetched = false;

const css = `
.cqf {
  position: fixed; inset: 0; z-index: 2147483000;
  pointer-events: auto; overflow: hidden; contain: strict;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
}
.cqf-bg, .cqf-grid, .cqf-rails, .cqf-streak, .cqf-near { position: absolute; left: 0; right: 0; }
.cqf-bg {
  inset: 0; opacity: 0;
  background: #030713;
}
.cqf-bg::after {
  content: ""; position: absolute; left: 0; right: 0; bottom: 0; top: var(--cqf-nav);
  background:
    radial-gradient(ellipse at 0% 15%, rgba(14,116,144,0.22) 0%, transparent 33%),
    radial-gradient(ellipse at 50% 115%, rgba(14,116,144,0.20) 0%, transparent 42%),
    linear-gradient(115deg, #050b14 0%, #020713 48%, #020613 100%);
}
/* CivilQuant's hero grid: vertical lines stay put, horizontal lines rush past */
.cqf-grid {
  inset: 0; opacity: 0;
  background-image: linear-gradient(90deg, rgba(255,255,255,0.018) 1px, transparent 1px);
  background-size: 80px 80px; background-position: center top;
}
.cqf-rails, .cqf-streak, .cqf-near { top: 0; height: calc(100% + var(--cqf-travel)); will-change: transform; }
.cqf-rails {
  opacity: 0;
  background-image: linear-gradient(rgba(255,255,255,0.018) 1px, transparent 1px);
  background-size: 80px 80px; background-position: center var(--cqf-nav);
}
/* Motion-blurred copy of the same lines, only visible at speed */
.cqf-streak {
  opacity: 0;
  background-image: linear-gradient(rgba(255,255,255,0.10) 1px, rgba(255,255,255,0.035) 2px, transparent 46px);
  background-size: 80px 80px; background-position: center var(--cqf-nav);
}
/* A nearer, sparser layer that moves faster (parallax) and is gone on landing */
.cqf-near {
  opacity: 0;
  background-image: linear-gradient(rgba(34,184,207,0.16) 1px, rgba(34,184,207,0.05) 2px, transparent 90px);
  background-size: 100% 260px;
}
.cqf-brand {
  position: absolute; inset: 0;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  perspective: 900px;
}
.cqf-logo {
  display: flex; align-items: center; gap: 15px;
  opacity: 0; will-change: transform, opacity;
}
.cqf-mark { width: 54px; height: 54px; flex-shrink: 0; display: block; }
.cqf-word {
  font-family: 'Barlow Condensed', 'Arial Narrow', sans-serif;
  font-size: 42px; font-weight: 800; line-height: 1; letter-spacing: -0.02em;
  color: #fff; white-space: nowrap;
}
.cqf-word span { color: #22b8cf; }
.cqf-label {
  margin: 28px 0 0; opacity: 0;
  font-size: 11px; line-height: 16px; letter-spacing: 0.18em; text-transform: uppercase;
  color: rgba(255,255,255,0.55);
}
.cqf-slow {
  position: absolute; left: 0; right: 0; bottom: 48px;
  display: flex; justify-content: center; gap: 24px;
  font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase;
  opacity: 0; transition: opacity 0.4s ease;
}
.cqf-slow.show { opacity: 1; }
.cqf-slow a, .cqf-slow button {
  font: inherit; letter-spacing: inherit; text-transform: inherit;
  background: none; border: 0; padding: 6px 0; cursor: pointer;
  color: rgba(255,255,255,0.6); text-decoration: none;
}
.cqf-slow a:hover, .cqf-slow button:hover,
.cqf-slow a:focus-visible, .cqf-slow button:focus-visible { color: #fff; }
.cqf-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
`;

function ensureStyles() {
  if (document.getElementById("cqf-style")) return;
  const s = document.createElement("style");
  s.id = "cqf-style";
  s.textContent = css;
  document.head.appendChild(s);
}

/* Warm up the destination on hover or focus so the arrival is quick. */
export function prefetchCivilQuant(href = "https://civilquant.ai/") {
  if (prefetched) return;
  prefetched = true;
  const origin = new URL(href).origin;
  for (const [rel, url] of [["preconnect", origin], ["prefetch", href]]) {
    const l = document.createElement("link");
    l.rel = rel;
    l.href = url;
    if (rel === "preconnect") l.crossOrigin = "";
    document.head.appendChild(l);
  }
}

function buildOverlay(navH, travel) {
  const el = document.createElement("div");
  el.className = "cqf";
  el.style.setProperty("--cqf-nav", `${navH}px`);
  el.style.setProperty("--cqf-travel", `${travel}px`);
  el.innerHTML = `
    <div class="cqf-bg"></div>
    <div class="cqf-grid"></div>
    <div class="cqf-near"></div>
    <div class="cqf-streak"></div>
    <div class="cqf-rails"></div>
    <div class="cqf-brand">
      <div class="cqf-logo" aria-hidden="true">
        <svg class="cqf-mark" viewBox="0 0 32 32">
          <rect width="32" height="32" rx="7" fill="#0e7490"></rect>
          <path d="M7 22h18M7 16h18M10 10v14M22 10v14" stroke="#fff" stroke-width="2.4" stroke-linecap="round" fill="none"></path>
        </svg>
        <span class="cqf-word">CivilQuant <span>AI</span></span>
      </div>
      <p class="cqf-label" aria-hidden="true">Entering civilquant.ai ↗</p>
    </div>
    <p class="cqf-sr" role="status">Opening civilquant.ai, an external website.</p>
    <div class="cqf-slow">
      <a class="cqf-continue">Continue to civilquant.ai</a>
      <button type="button" class="cqf-stay">Stay here</button>
    </div>`;
  return el;
}

const BLOCK_KEYS = new Set([" ", "PageDown", "PageUp", "ArrowDown", "ArrowUp", "Home", "End"]);

export function fallToCivilQuant(e) {
  // Leave anything but a plain primary click to the browser (new tab, etc).
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const link = e.currentTarget;
  const root = document.getElementById("root");
  if (!root || typeof root.animate !== "function") return; // plain navigation
  e.preventDefault();
  if (running) return; // ignore repeat clicks
  running = true;

  const href = link.href;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const vh = window.innerHeight;
  const navH = window.innerWidth >= 1024 ? 81 : 73; // where civilquant.ai's hero (and its grid) starts
  const travel = 80 * Math.ceil((vh * 2.6) / 80); // whole grid cells, so lines land on the grid

  ensureStyles();
  const overlay = buildOverlay(navH, travel);
  document.body.appendChild(overlay);
  const q = (s) => overlay.querySelector(s);
  const anims = [];
  const play = (node, frames, opts) => {
    const a = node.animate(frames, { fill: "both", ...opts });
    anims.push(a);
    return a;
  };
  const timers = [];
  let navigated = false;

  // Hold the scroll position still; no layout or scrollbar change.
  const stop = (ev) => ev.preventDefault();
  const stopKeys = (ev) => {
    if (ev.key === "Escape" && !navigated) return cleanup();
    if (BLOCK_KEYS.has(ev.key)) ev.preventDefault();
  };
  window.addEventListener("wheel", stop, { passive: false });
  window.addEventListener("touchmove", stop, { passive: false });
  window.addEventListener("keydown", stopKeys, true);

  function cleanup() {
    timers.forEach(clearTimeout);
    anims.forEach((a) => a.cancel());
    overlay.remove();
    root.style.transformOrigin = "";
    document.documentElement.style.background = "";
    document.body.style.background = "";
    window.removeEventListener("wheel", stop);
    window.removeEventListener("touchmove", stop);
    window.removeEventListener("keydown", stopKeys, true);
    window.removeEventListener("pageshow", onShow);
    running = false;
  }
  // Coming Back from civilquant.ai via the back-forward cache: restore the page.
  function onShow(ev) {
    if (ev.persisted) cleanup();
  }
  window.addEventListener("pageshow", onShow);

  q(".cqf-continue").href = href;
  q(".cqf-stay").addEventListener("click", () => {
    window.stop();
    cleanup();
    link.focus();
  });

  if (reduce) {
    // Simple, non-spatial: fade to CivilQuant's palette and mark, then go.
    play(q(".cqf-bg"), [{ opacity: 0 }, { opacity: 1 }], { duration: 240, easing: "ease" });
    play(q(".cqf-grid"), [{ opacity: 0 }, { opacity: 1 }], { duration: 240, easing: "ease" });
    play(q(".cqf-rails"), [{ opacity: 0 }, { opacity: 1 }], { duration: 240, easing: "ease" });
    play(q(".cqf-logo"), [{ opacity: 0 }, { opacity: 1 }], { duration: 240, delay: 120, easing: "ease" });
    play(q(".cqf-label"), [{ opacity: 0 }, { opacity: 1 }], { duration: 240, delay: 120, easing: "ease" });
  } else {
    // Only what is on screen falls away, as one slab, into a dark void.
    const rect = root.getBoundingClientRect();
    const fromTop = -rect.top;
    const fromBottom = Math.max(0, rect.height - fromTop - vh);
    root.style.transformOrigin = `50% ${fromTop + vh / 2}px`;
    document.documentElement.style.background = "#000";
    document.body.style.background = "#000";
    play(root, [
      { clipPath: `inset(${fromTop}px 0 ${fromBottom}px 0 round 0px)` },
      { clipPath: `inset(${fromTop}px 0 ${fromBottom}px 0 round 28px)` },
    ], { duration: 500, delay: 120, easing: EASE_OUT });

    // Stage 1, activation (0–220 ms): the card presses, the page tips forward.
    play(link, [{ transform: "scale(1)" }, { transform: "scale(0.97)", offset: 0.4 }, { transform: "scale(0.985)" }], { duration: 260, easing: EASE_OUT });
    // Stage 2, freefall (220–820 ms): the page falls away upward and into depth.
    play(root, [
      { transform: "perspective(1200px) translate3d(0,0,0) rotateX(0deg)", opacity: 1 },
      { transform: "perspective(1200px) translate3d(0,-1.5vh,-70px) rotateX(5deg)", opacity: 1, offset: 0.27, easing: EASE_FALL },
      { transform: "perspective(1200px) translate3d(0,-20vh,-760px) rotateX(13deg)", opacity: 0.9, offset: 0.68, easing: "linear" },
      { transform: "perspective(1200px) translate3d(0,-70vh,-2000px) rotateX(19deg)", opacity: 0 },
    ], { duration: 880, easing: EASE_OUT });

    // CivilQuant's environment takes over as the page drops away.
    play(q(".cqf-bg"), [{ opacity: 0 }, { opacity: 1 }], { duration: 520, delay: 320, easing: "ease-in" });
    play(q(".cqf-grid"), [{ opacity: 0 }, { opacity: 1 }], { duration: 500, delay: 600, easing: "ease" });

    // Floors rushing past: accelerate, peak, then decelerate onto the hero grid.
    const fall = [{ transform: "translate3d(0,0,0)" }, { transform: `translate3d(0,${-travel}px,0)` }];
    const fallOpts = { duration: 1180, delay: 230, easing: EASE_FALL_AND_LAND };
    play(q(".cqf-rails"), fall, fallOpts);
    play(q(".cqf-rails"), [{ opacity: 0 }, { opacity: 1 }], { duration: 400, delay: 300, easing: "ease" });
    play(q(".cqf-streak"), fall, fallOpts);
    play(q(".cqf-streak"), [{ opacity: 0 }, { opacity: 1, offset: 0.35 }, { opacity: 1, offset: 0.55 }, { opacity: 0 }], { duration: 1050, delay: 260, easing: "linear" });
    play(q(".cqf-near"), [{ transform: "translate3d(0,0,0) scale(1.15)" }, { transform: `translate3d(0,${-travel * 1.7}px,0) scale(1.15)` }], fallOpts);
    play(q(".cqf-near"), [{ opacity: 0 }, { opacity: 1, offset: 0.35 }, { opacity: 0.6, offset: 0.6 }, { opacity: 0 }], { duration: 900, delay: 260, easing: "linear" });

    // Stage 3, brand immersion (700–1300 ms): the mark rises out of the depth.
    play(q(".cqf-logo"), [
      { transform: "translate3d(0,46vh,-900px) rotateX(18deg)", opacity: 0 },
      { opacity: 1, offset: 0.35 },
      { transform: "translate3d(0,0,0) rotateX(0deg)", opacity: 1 },
    ], { duration: 640, delay: 680, easing: EASE_OUT });
    play(q(".cqf-label"), [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], { duration: 360, delay: 1020, easing: EASE_OUT });
  }

  // Stage 4, arrival: hand over to civilquant.ai, which opens on this frame.
  timers.push(setTimeout(() => {
    navigated = true;
    window.location.assign(href);
    timers.push(setTimeout(() => q(".cqf-slow").classList.add("show"), SLOW_AFTER));
  }, reduce ? NAV_AT_REDUCED : NAV_AT));
}
