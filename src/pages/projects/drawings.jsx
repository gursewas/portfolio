/*
 * Procedural engineering plates for the Projects gallery.
 *
 * Each plate is an 800×500 SVG "drawing sheet" generated from a seed, so a
 * project always renders the same drawing. Kinds: grading, bioswale,
 * floodplain, street, cutfill, hydrograph, utility, watershed, park, site.
 * Line styles (dw-*) live in styles.js. Elements with `dw-d` draw themselves
 * in when the plate scrolls into view; `dw-fade` groups fade in.
 */
import { useEffect, useId, useMemo, useRef, useState } from "react";

const W = 800;
const H = 500;
const f = (n) => Math.round(n * 10) / 10;
const PLANS = new Set(["grading", "utility", "watershed", "park", "site"]);

/* ---------- math helpers ---------- */

function rng(seed) {
  let a = seed >>> 0 || 1;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* Catmull-Rom spline through points, as cubic Béziers. */
function smooth(pts, closed = false) {
  const n = pts.length;
  if (n < 2) return "";
  const P = (i) => (closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  const segs = closed ? n : n - 1;
  for (let i = 0; i < segs; i++) {
    const [p0, p1, p2, p3] = [P(i - 1), P(i), P(i + 1), P(i + 2)];
    d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(
      p2[0] - (p3[0] - p1[0]) / 6
    )} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return closed ? d + "Z" : d;
}

const poly = (pts, closed = true) =>
  pts.map((p, i) => `${i ? "L" : "M"}${f(p[0])} ${f(p[1])}`).join("") + (closed ? "Z" : "");

/* Closed organic loop around a centre. */
function blob(r, cx, cy, rx, ry, wobble = 0.14, n = 10) {
  const ph = [r() * 6.28, r() * 6.28];
  return Array.from({ length: n }, (_, i) => {
    const t = (i / n) * Math.PI * 2;
    const k = 1 + wobble * (Math.sin(2 * t + ph[0]) * 0.6 + Math.sin(3 * t + ph[1]) * 0.4) + (r() - 0.5) * wobble * 0.6;
    return [cx + Math.cos(t) * rx * k, cy + Math.sin(t) * ry * k];
  });
}

/* Smooth terrain: regional slope + gaussian hills/hollows + gentle undulation. */
function terrain(r, relief = 1) {
  const hills = Array.from({ length: 5 }, () => ({
    x: r() * W,
    y: r() * H,
    s: 90 + r() * 150,
    a: (r() - 0.4) * 38 * relief,
  }));
  const gx = (r() - 0.5) * 0.05;
  const gy = 0.02 + r() * 0.03;
  const ph = r() * 6.28;
  return (x, y) =>
    120 - gx * x - gy * y +
    hills.reduce((s, h) => s + h.a * Math.exp(-((x - h.x) ** 2 + (y - h.y) ** 2) / (2 * h.s * h.s)), 0) +
    2.5 * Math.sin(x / 95 + ph) * Math.cos(y / 130);
}

function niceLevels(field, count) {
  let mn = Infinity;
  let mx = -Infinity;
  for (let x = 0; x <= W; x += 20)
    for (let y = 0; y <= H; y += 20) {
      const v = field(x, y);
      if (v < mn) mn = v;
      if (v > mx) mx = v;
    }
  const raw = (mx - mn) / count;
  const p = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * p).find((s) => s >= raw);
  const levels = [];
  for (let v = Math.ceil(mn / step) * step; v < mx; v += step) levels.push(+v.toFixed(3));
  return { levels, step };
}

/* Marching squares: one path of segments per contour level. */
function contours(field, levels, nx = 72, ny = 45) {
  const dx = W / nx;
  const dy = H / ny;
  const v = new Float64Array((nx + 1) * (ny + 1));
  for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) v[j * (nx + 1) + i] = field(i * dx, j * dy);
  const at = (i, j) => v[j * (nx + 1) + i];
  return levels.map((L) => {
    let d = "";
    for (let j = 0; j < ny; j++)
      for (let i = 0; i < nx; i++) {
        const a = at(i, j), b = at(i + 1, j), c = at(i + 1, j + 1), e = at(i, j + 1);
        const idx = (a > L ? 8 : 0) | (b > L ? 4 : 0) | (c > L ? 2 : 0) | (e > L ? 1 : 0);
        if (idx === 0 || idx === 15) continue;
        const x = i * dx, y = j * dy;
        const t = (p, q) => (L - p) / (q - p);
        const E = {
          T: [x + dx * t(a, b), y],
          R: [x + dx, y + dy * t(b, c)],
          B: [x + dx * t(e, c), y + dy],
          L: [x, y + dy * t(a, e)],
        };
        const seg = {
          1: ["L", "B"], 14: ["L", "B"], 2: ["B", "R"], 13: ["B", "R"],
          4: ["T", "R"], 11: ["T", "R"], 8: ["T", "L"], 7: ["T", "L"],
          3: ["L", "R"], 12: ["L", "R"], 6: ["T", "B"], 9: ["T", "B"],
          5: ["L", "B", "T", "R"], 10: ["T", "L", "B", "R"],
        }[idx];
        for (let k = 0; k < seg.length; k += 2) {
          const p = E[seg[k]], q = E[seg[k + 1]];
          d += `M${f(p[0])} ${f(p[1])}L${f(q[0])} ${f(q[1])}`;
        }
      }
    return { level: L, d };
  });
}

/* ---------- drawing primitives ---------- */

const T = ({ x, y, children, a = "start", s = 10, c = "", rot }) => (
  <text
    x={f(x)}
    y={f(y)}
    textAnchor={a}
    fontSize={s}
    className={`dw-t ${c}`}
    transform={rot ? `rotate(${rot} ${f(x)} ${f(y)})` : undefined}
  >
    {children}
  </text>
);

function Arrow({ x1, y1, x2, y2, c = "dw-w", head = 6 }) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const p = (s) => [x2 - head * Math.cos(a + s), y2 - head * Math.sin(a + s)];
  const [p1, p2] = [p(-0.45), p(0.45)];
  return (
    <g className={c}>
      <line x1={f(x1)} y1={f(y1)} x2={f(x2)} y2={f(y2)} />
      <path d={`M${f(p1[0])} ${f(p1[1])}L${f(x2)} ${f(y2)}L${f(p2[0])} ${f(p2[1])}`} />
    </g>
  );
}

/* Horizontal dimension line with ticks and a centred label above. */
function Dim({ x1, x2, y, label }) {
  return (
    <g className="dw-l2">
      <line x1={x1} y1={y} x2={x2} y2={y} />
      <line x1={x1} y1={y - 5} x2={x1} y2={y + 5} />
      <line x1={x2} y1={y - 5} x2={x2} y2={y + 5} />
      <T x={(x1 + x2) / 2} y={y - 7} a="middle" s={9}>{label}</T>
    </g>
  );
}

/* Callout: leader from a point to a label. */
function Callout({ x, y, tx, ty, children, a = "start" }) {
  return (
    <g className="dw-anno">
      <path className="dw-f" d={`M${f(x)} ${f(y)}L${f(tx)} ${f(ty)}`} />
      <circle cx={f(x)} cy={f(y)} r={1.8} className="dw-dot" />
      <T x={tx + (a === "start" ? 5 : -5)} y={ty + 3} a={a} s={9}>{children}</T>
    </g>
  );
}

const Grass = ({ x, y, h = 18 }) => (
  <path
    className="dw-f"
    d={[-0.5, -0.25, 0, 0.25, 0.5].map((k) => `M${x} ${y}L${f(x + k * h * 0.7)} ${f(y - h * (1 - Math.abs(k) * 0.5))}`).join("")}
  />
);

function Tree({ x, y, r = 30, trunk = 50 }) {
  return (
    <g>
      <line className="dw-l2" x1={x} y1={y} x2={x} y2={y - trunk} />
      <circle className="dw-l2" cx={x} cy={y - trunk - r * 0.7} r={r} />
      <circle className="dw-x" cx={x} cy={y - trunk - r * 0.7} r={r * 0.62} />
    </g>
  );
}

const Canopy = ({ x, y, r }) => (
  <g>
    <circle className="dw-f" cx={f(x)} cy={f(y)} r={f(r)} />
    <circle className="dw-dot" cx={f(x)} cy={f(y)} r={1.2} />
  </g>
);

/* ---------- plates ---------- */

function grading({ r }) {
  const field = terrain(r, 1.1);
  const pads = [
    [120, 95, 170, 100],
    [450, 80, 190, 110],
    [290, 290, 210, 105],
  ].map(([x, y, w, h], i) => {
    x += (r() - 0.5) * 40;
    y += (r() - 0.5) * 30;
    return { x, y, w, h, e: Math.round(field(x + w / 2, y + h / 2) * 2) / 2, n: "ABC"[i] };
  });
  const proposed = (x, y) => {
    let z = field(x, y);
    for (const p of pads) {
      const d = Math.hypot(Math.max(p.x - x, 0, x - p.x - p.w), Math.max(p.y - y, 0, y - p.y - p.h));
      const t = Math.min(1, d / 55);
      const s = t * t * (3 - 2 * t);
      z = p.e * (1 - s) + z * s;
    }
    return z;
  };
  const { levels, step } = niceLevels(field, 16);
  const ex = contours(field, levels);
  const pr = contours(proposed, levels);
  const major = (L) => Math.abs(L / (step * 5) - Math.round(L / (step * 5))) < 1e-6;

  const arrows = [];
  for (let k = 0; k < 40 && arrows.length < 9; k++) {
    const x = 60 + r() * 680, y = 50 + r() * 380;
    if (pads.some((p) => x > p.x - 25 && x < p.x + p.w + 25 && y > p.y - 25 && y < p.y + p.h + 25)) continue;
    const gx = (proposed(x + 2, y) - proposed(x - 2, y)) / 4;
    const gy = (proposed(x, y + 2) - proposed(x, y - 2)) / 4;
    const m = Math.hypot(gx, gy);
    if (m < 0.02) continue;
    arrows.push({ x, y, dx: (-gx / m) * 24, dy: (-gy / m) * 24 });
  }
  const spots = Array.from({ length: 6 }, () => [70 + r() * 660, 60 + r() * 360]);
  const xs = pads.flatMap((p) => [p.x, p.x + p.w]);
  const ys = pads.flatMap((p) => [p.y, p.y + p.h]);
  const lim = [Math.min(...xs) - 45, Math.min(...ys) - 40, Math.max(...xs) + 45, Math.max(...ys) + 40];

  return (
    <>
      <g className="dw-fade">
        {ex.map((c) => (
          <path key={`e${c.level}`} d={c.d} className="dw-x" strokeDasharray="3 4" />
        ))}
      </g>
      <g className="dw-fade dw-fade2">
        {pr.map((c) => (
          <path key={`p${c.level}`} d={c.d} className={major(c.level) ? "dw-l" : "dw-l2"} />
        ))}
      </g>
      <rect
        x={f(lim[0])} y={f(lim[1])} width={f(lim[2] - lim[0])} height={f(lim[3] - lim[1])} rx={18}
        className="dw-l2" strokeDasharray="12 4 2 4"
      />
      <T x={lim[2] - 8} y={lim[3] + 14} a="end" s={9}>LIMIT OF GRADING</T>
      {pads.map((p) => (
        <g key={p.n}>
          <rect x={f(p.x)} y={f(p.y)} width={p.w} height={p.h} className="dw-bold dw-d dw-pad" pathLength={1} />
          <T x={p.x + p.w / 2} y={p.y + p.h / 2 - 4} a="middle" s={11} c="dw-strong">PAD {p.n}</T>
          <T x={p.x + p.w / 2} y={p.y + p.h / 2 + 12} a="middle" s={9}>FF {p.e.toFixed(2)}</T>
        </g>
      ))}
      {arrows.map((a, i) => (
        <Arrow key={i} x1={a.x} y1={a.y} x2={a.x + a.dx} y2={a.y + a.dy} />
      ))}
      {spots.map(([x, y], i) => (
        <g key={i}>
          <path className="dw-l2" d={`M${f(x - 4)} ${f(y)}L${f(x + 4)} ${f(y)}M${f(x)} ${f(y - 4)}L${f(x)} ${f(y + 4)}`} />
          <T x={x + 6} y={y - 4} s={8}>{proposed(x, y).toFixed(1)}</T>
        </g>
      ))}
      <g className="dw-legend">
        <rect x={28} y={28} width={170} height={58} className="dw-f dw-solid" />
        <line x1={40} y1={46} x2={70} y2={46} className="dw-x" strokeDasharray="3 4" />
        <T x={78} y={49} s={8}>EXISTING CONTOUR</T>
        <line x1={40} y1={62} x2={70} y2={62} className="dw-l" />
        <T x={78} y={65} s={8}>PROPOSED CONTOUR</T>
        <Arrow x1={40} y1={77} x2={70} y2={77} head={4} />
        <T x={78} y={80} s={8}>DRAINAGE FLOW</T>
      </g>
    </>
  );
}

function bioswale({ P }) {
  const ground = [
    [20, 236], [190, 233], [190, 222], [212, 222], [290, 290], [430, 290], [510, 222], [780, 222],
  ];
  return (
    <>
      <rect x={20} y={385} width={760} height={80} fill={P("hatch")} />
      <line x1={20} y1={385} x2={780} y2={385} className="dw-x" />
      {/* road structural section */}
      <rect x={20} y={236} width={170} height={12} fill={P("dots")} />
      <line x1={20} y1={248} x2={190} y2={248} className="dw-f" />
      <line x1={20} y1={272} x2={190} y2={272} className="dw-x" strokeDasharray="4 3" />
      {/* sidewalk slab */}
      <rect x={510} y={222} width={270} height={11} fill={P("dots")} className="dw-f" />
      {/* bioretention layers */}
      <rect x={270} y={290} width={180} height={6} className="dw-wf" />
      <rect x={270} y={296} width={180} height={54} fill={P("dots")} />
      <rect x={270} y={350} width={180} height={35} fill={P("gravel")} />
      <rect x={270} y={290} width={180} height={95} className="dw-l2" />
      <line x1={270} y1={350} x2={450} y2={350} className="dw-f" />
      <circle cx={360} cy={372} r={9} className="dw-w" />
      {[-4, 0, 4].map((k) => (
        <circle key={k} cx={360 + k} cy={378} r={0.9} className="dw-dot" />
      ))}
      <rect x={436} y={250} width={8} height={122} className="dw-l2" />
      {/* ponding water */}
      <path d="M264 268L456 268L430 290L290 290Z" className="dw-wf" />
      <line x1={264} y1={268} x2={456} y2={268} className="dw-w" strokeDasharray="6 4" />
      <path d="M352 258l8 8l8 -8z" className="dw-w" />
      <path d={poly(ground, false)} className="dw-bold dw-d" pathLength={1} />
      {[300, 316, 334, 352, 378, 396, 414].map((x) => (
        <Grass key={x} x={x} y={290} h={14 + (x % 3) * 4} />
      ))}
      <Grass x={240} y={250} h={14} />
      <Grass x={485} y={244} h={14} />
      <Tree x={620} y={222} r={40} trunk={60} />
      <Arrow x1={70} y1={226} x2={176} y2={226} />
      <T x={70} y={216} s={9}>RUNOFF FROM STREET</T>
      {[318, 360, 402].map((x) => (
        <Arrow key={x} x1={x} y1={300} x2={x} y2={334} head={5} />
      ))}
      <Dim x1={212} x2={510} y={170} label={"10'-0\" BIORETENTION PLANTER"} />
      <T x={360} y={252} a="middle" s={9}>6&quot; PONDING</T>
      <Callout x={186} y={228} tx={110} ty={300}>CURB CUT INLET</Callout>
      <Callout x={440} y={258} tx={540} ty={262}>OVERFLOW RISER</Callout>
      <Callout x={450} y={293} tx={540} ty={292}>3&quot; ARBORIST MULCH</Callout>
      <Callout x={450} y={322} tx={540} ty={320}>18&quot; BIOTREATMENT SOIL MIX</Callout>
      <Callout x={450} y={362} tx={540} ty={348}>12&quot; CLASS II PERMEABLE ROCK</Callout>
      <Callout x={369} y={372} tx={540} ty={376}>4&quot; PERFORATED UNDERDRAIN</Callout>
      <Callout x={450} y={410} tx={540} ty={410}>NATIVE SOIL — INFILTRATION</Callout>
      <T x={30} y={300} s={9} c="dw-strong">TRAVEL LANE</T>
      <T x={700} y={212} s={9} a="middle">SIDEWALK</T>
    </>
  );
}

function floodplain({ r, P, variant }) {
  const j = () => (r() - 0.5) * 10;
  const coastal = variant === "coastal";
  const ground = coastal
    ? [[20, 150], [130, 158], [230, 178], [330, 200], [400, 210], [430, 236], [470, 236], [520, 290], [560, 310], [600, 302], [620, 330], [680, 360], [780, 392]]
    : [[20, 150], [120, 156], [180, 248], [290, 258], [330, 300], [362, 372], [438, 376], [470, 306], [560, 296], [612, 246], [650, 186], [690, 182], [780, 192]];
  const existing = coastal
    ? [[20, 150], [130, 158], [230, 178], [330, 200], [430, 222], [520, 262], [600, 300], [680, 352], [780, 392]]
    : [[20, 150], [120, 156], [200, 198], [300, 236], [350, 298], [375, 382], [425, 386], [455, 300], [540, 248], [640, 214], [780, 192]];
  ground.forEach((p, i) => i && i < ground.length - 1 && (p[1] += j()));
  const g = smooth(ground);
  const above = `${g}L780 0L20 0Z`;
  const below = `${g}L780 470L20 470Z`;
  const lines = coastal
    ? [
        { y: 352, t: "MHHW 6.9'", w: false },
        { y: 304, t: "100-YR TWL 11.2'", w: true },
        { y: 280, t: "+2 FT SLR (2050)", w: true, d: "6 4" },
        { y: 252, t: "+5 FT SLR (2100)", w: true, d: "2 4" },
      ]
    : [
        { y: 338, t: "2-YR WSE 9.6'", w: false },
        { y: 232, t: "EXISTING 100-YR WSE 24.1'", w: false, d: "6 4" },
        { y: 252, t: "PROPOSED 100-YR WSE 22.3'", w: true },
      ];
  const wseFill = coastal ? 280 : 252;
  const cid = `fp${Math.round(r() * 1e6)}`;
  return (
    <>
      <defs>
        <clipPath id={cid}>
          <path d={above} />
        </clipPath>
      </defs>
      <path d={below} fill={P("hatch")} />
      <rect x={20} y={wseFill} width={760} height={H - wseFill} className="dw-wf" clipPath={`url(#${cid})`} />
      <g clipPath={`url(#${cid})`}>
        {lines.map((l) => (
          <line key={l.t} x1={20} y1={l.y} x2={780} y2={l.y} className={l.w ? "dw-w" : "dw-l2"} strokeDasharray={l.d} />
        ))}
      </g>
      <path d={smooth(existing)} className="dw-l2" strokeDasharray="4 4" />
      <path d={g} className="dw-bold dw-d" pathLength={1} />
      {lines.map((l) => (
        <g key={l.t} className="dw-anno">
          <path d={`M${coastal ? 764 : 724} ${l.y - 8}l6 6l6 -6z`} className={l.w ? "dw-w" : "dw-l2"} />
          <T x={coastal ? 758 : 718} y={l.y - 4} a="end" s={9}>{l.t}</T>
        </g>
      ))}
      {coastal ? (
        <>
          <rect x={418} y={206} width={64} height={30} className="dw-l" />
          <T x={450} y={196} a="middle" s={9} c="dw-strong">RAISED PROMENADE</T>
          {[540, 560, 578, 596].map((x, i) => (
            <circle key={x} cx={x} cy={300 + i * 3} r={7} className="dw-l2" />
          ))}
          <Callout x={570} y={304} tx={470} ty={410} a="end">LIVING SHORELINE — ROCK SILL</Callout>
          <Callout x={300} y={196} tx={180} ty={110}>PROTECTED UPLAND / PARK</Callout>
          {[110, 180, 250].map((x) => (
            <Tree key={x} x={x} y={ground[0][1] + (x - 20) * 0.17} r={22} trunk={28} />
          ))}
        </>
      ) : (
        <>
          <Callout x={240} y={254} tx={210} ty={120}>RE-GRADED FLOODPLAIN TERRACE</Callout>
          <Callout x={400} y={372} tx={470} ty={430}>LOW-FLOW CHANNEL</Callout>
          <Callout x={660} y={186} tx={640} ty={120}>SETBACK LEVEE</Callout>
          {[220, 260, 520].map((x) => (
            <Tree key={x} x={x} y={x < 400 ? 256 : 296} r={18} trunk={22} />
          ))}
        </>
      )}
      <line x1={20} y1={470} x2={780} y2={470} className="dw-f" />
      {Array.from({ length: 5 }, (_, i) => (
        <g key={i}>
          <line x1={60 + i * 100} y1={466} x2={60 + i * 100} y2={474} className="dw-f" />
          <T x={60 + i * 100} y={462} a="middle" s={8}>{`${i}+00`}</T>
        </g>
      ))}
      <T x={30} y={36} s={9} c="dw-strong">{coastal ? "SHORELINE SECTION A–A" : "FLOODPLAIN SECTION A–A"}</T>
      <T x={30} y={50} s={8}>VERT. EXAG. 5:1 · ELEVATIONS NAVD88</T>
    </>
  );
}

function street({ P }) {
  const segs = [
    ["SIDEWALK", 12], ["BIORETENTION", 8], ["BIKE", 6], ["BUFFER", 3], ["TRAVEL", 11],
    ["TRAVEL", 11], ["BUFFER", 3], ["BIKE", 6], ["BIORETENTION", 8], ["SIDEWALK", 12],
  ];
  const s = 9;
  const xs = [40];
  segs.forEach(([, w]) => xs.push(xs[xs.length - 1] + w * s));
  const [a, b, c] = [xs[1], xs[2], xs[8]];
  const d = xs[9];
  const surface = [
    [20, 250], [a, 250], [a, 286], [b - 2, 286], [b - 2, 254], [b + 2, 254], [b + 2, 262],
    [400, 258], [c - 2, 262], [c - 2, 254], [c + 2, 254], [c + 2, 286], [d, 286], [d, 250], [780, 250],
  ];
  const planters = [[a, b], [c, d]];
  return (
    <>
      <rect x={20} y={290} width={760} height={175} fill={P("hatch")} opacity={0.6} />
      {[40, 760].map((x) => (
        <g key={x}>
          <line x1={x} y1={250} x2={x} y2={30} className="dw-l2" />
          {Array.from({ length: 5 }, (_, i) => (
            <line key={i} x1={x === 40 ? 20 : 760} x2={x === 40 ? 40 : 780} y1={70 + i * 36} y2={70 + i * 36} className="dw-x" />
          ))}
        </g>
      ))}
      {planters.map(([x1, x2]) => (
        <g key={x1}>
          <rect x={x1} y={286} width={x2 - x1} height={44} fill={P("dots")} />
          <rect x={x1} y={330} width={x2 - x1} height={22} fill={P("gravel")} />
          <rect x={x1} y={276} width={x2 - x1} height={10} className="dw-wf" />
          <circle cx={(x1 + x2) / 2} cy={342} r={5} className="dw-w" />
          <Tree x={(x1 + x2) / 2} y={286} r={40} trunk={84} />
          <Grass x={x1 + 12} y={286} h={12} />
          <Grass x={x2 - 12} y={286} h={12} />
        </g>
      ))}
      <path d={poly(surface, false)} className="dw-bold dw-d" pathLength={1} />
      {xs.slice(2, 9).map((x) => (
        <line key={x} x1={x} y1={256} x2={x} y2={250} className="dw-f" />
      ))}
      {segs.map(([n, w], i) => (
        <T key={i} x={xs[i] + (w * s) / 2} y={n === "BIORETENTION" ? 300 : 242} a="middle" s={n === "BIORETENTION" || n === "BUFFER" ? 7 : 8}>
          {n === "BIORETENTION" ? "BIO" : n === "BUFFER" ? "" : n}
        </T>
      ))}
      <g>
        <line x1={40} y1={60} x2={760} y2={60} className="dw-l2" />
        {xs.map((x) => (
          <line key={x} x1={x} y1={55} x2={x} y2={65} className="dw-l2" />
        ))}
        {segs.map(([, w], i) => (
          <T key={i} x={xs[i] + (w * s) / 2} y={76} a="middle" s={8}>{`${w}'`}</T>
        ))}
        <T x={400} y={48} a="middle" s={9} c="dw-strong">80&apos; RIGHT-OF-WAY</T>
      </g>
      <Arrow x1={b + 26} y1={259} x2={b + 4} y2={259} head={5} />
      <Arrow x1={c - 26} y1={259} x2={c - 4} y2={259} head={5} />
      {/* utilities */}
      <circle cx={330} cy={326} r={7} className="dw-w" />
      <circle cx={400} cy={398} r={9} className="dw-l" />
      <circle cx={470} cy={356} r={12} className="dw-w" />
      <circle cx={470} cy={356} r={8} className="dw-w" />
      <rect x={672} y={304} width={44} height={26} className="dw-l2" />
      {[684, 694, 704].map((x) => (
        <circle key={x} cx={x} cy={317} r={3.5} className="dw-f" />
      ))}
      <Callout x={330} y={333} tx={250} ty={372} a="end">12&quot; WATER</Callout>
      <Callout x={400} y={407} tx={300} ty={430} a="end">8&quot; SANITARY @ 9&apos;</Callout>
      <Callout x={482} y={356} tx={520} ty={392}>24&quot; STORM DRAIN</Callout>
      <Callout x={694} y={330} tx={700} ty={380} a="end">JOINT TRENCH</Callout>
      <T x={30} y={470} s={8}>TYPICAL SECTION · NTS</T>
    </>
  );
}

function cutfill({ r, P }) {
  const ph = r() * 6.28;
  const ph2 = r() * 6.28;
  const ex = (x) => 250 - 70 * Math.sin(((x - 40) / 720) * Math.PI * 1.15 + ph * 0.3) + 16 * Math.sin(x / 70 + ph2);
  const exPts = Array.from({ length: 37 }, (_, i) => [40 + i * 20, ex(40 + i * 20)]);
  const mean = (a, b) => {
    let s = 0;
    for (let x = a; x <= b; x += 10) s += ex(x);
    return s / (Math.floor((b - a) / 10) + 1);
  };
  const y1 = mean(40, 250), y2 = mean(290, 520), y3 = mean(560, 760);
  const prop = [[40, y1], [250, y1], [290, y2], [520, y2], [560, y3], [760, y3]];
  const propAt = (x) => {
    for (let i = 0; i < prop.length - 1; i++) {
      const [ax, ay] = prop[i], [bx, by] = prop[i + 1];
      if (x >= ax && x <= bx) return ay + ((by - ay) * (x - ax)) / (bx - ax || 1);
    }
    return prop[prop.length - 1][1];
  };
  let cut = { d: 0, x: 0 }, fill = { d: 0, x: 0 };
  for (let x = 90; x <= 710; x += 10) {
    const d = propAt(x) - ex(x);
    if (d > cut.d) cut = { d, x };
    if (-d > fill.d) fill = { d: -d, x };
  }
  const region = `${poly(exPts, false)}${poly([...prop].reverse(), false).replace("M", "L")}Z`;
  const cidA = `cfA${Math.round(r() * 1e6)}`, cidB = `cfB${Math.round(r() * 1e6)}`;
  const vCut = Math.round((15000 + r() * 8000) / 10) * 10;
  const vFill = vCut - Math.round((100 + r() * 500) / 10) * 10;
  const el = (y) => (200 - y / 4).toFixed(1);
  return (
    <>
      <defs>
        <clipPath id={cidA}>
          <path d={`${poly(prop, false)}L760 0L40 0Z`} />
        </clipPath>
        <clipPath id={cidB}>
          <path d={`${poly(prop, false)}L760 500L40 500Z`} />
        </clipPath>
      </defs>
      <path d={region} fill={P("hatch")} clipPath={`url(#${cidA})`} />
      <path d={region} fill={P("hatch2")} className="dw-wf2" clipPath={`url(#${cidB})`} />
      <path d={smooth(exPts)} className="dw-l2" strokeDasharray="5 4" />
      <path d={poly(prop, false)} className="dw-bold dw-d" pathLength={1} />
      {[[40, 250, y1], [290, 520, y2], [560, 760, y3]].map(([a, b, y], i) => (
        <T key={i} x={(a + b) / 2} y={y - 14 - (ex((a + b) / 2) < y ? 40 : 0)} a="middle" s={9} c="dw-strong">
          {`PAD ${i + 1} · EL ${el(y)}`}
        </T>
      ))}
      <T x={cut.x} y={propAt(cut.x) - cut.d / 2 + 4} a="middle" s={11} c="dw-strong">CUT</T>
      <T x={fill.x} y={propAt(fill.x) + fill.d / 2 + 4} a="middle" s={11} c="dw-strong">FILL</T>
      <T x={280} y={(y1 + y2) / 2 - 10} s={8}>2:1 SLOPE</T>
      <g className="dw-legend">
        <rect x={28} y={28} width={196} height={74} className="dw-f dw-solid" />
        <T x={40} y={46} s={9} c="dw-strong">EARTHWORK SUMMARY</T>
        <T x={40} y={63} s={9}>{`CUT   ${vCut.toLocaleString("en-US")} CY`}</T>
        <T x={40} y={77} s={9}>{`FILL  ${vFill.toLocaleString("en-US")} CY`}</T>
        <T x={40} y={91} s={9}>{`NET   ${(vCut - vFill).toLocaleString("en-US")} CY EXPORT`}</T>
      </g>
      <line x1={40} y1={466} x2={760} y2={466} className="dw-f" />
      {Array.from({ length: 6 }, (_, i) => (
        <T key={i} x={40 + i * 103} y={480} a="middle" s={8}>{`${i * 2}+00`}</T>
      ))}
      <T x={760} y={36} a="end" s={8}>VERT. EXAG. 5:1</T>
    </>
  );
}

function hydrograph({ r }) {
  const [x0, x1, y0, y1] = [90, 740, 170, 410];
  const qPost = Math.round(380 + r() * 140);
  const k = 0.5 + r() * 0.06;
  const h = (t, tp, e) => (t <= 0 ? 0 : (t / tp * Math.exp(1 - t / tp)) ** e);
  const curves = {
    post: (t) => h(t, 6.5, 4),
    pre: (t) => 0.45 * h(t, 9, 3),
    mit: (t) => k * h(t, 9.5, 2.2),
  };
  const X = (t) => x0 + ((x1 - x0) * t) / 24;
  const Y = (q) => y1 - ((y1 - y0) * q) / 1.15;
  const sample = (fn) => Array.from({ length: 97 }, (_, i) => [X(i / 4), Y(fn(i / 4))]);
  const post = sample(curves.post), pre = sample(curves.pre), mit = sample(curves.mit);
  const peak = (pts) => pts.reduce((m, p) => (p[1] < m[1] ? p : m));
  const [pp, pr, pm] = [peak(post), peak(pre), peak(mit)];
  const cfs = (p) => Math.round(((y1 - p[1]) / (y1 - y0)) * 1.15 * qPost);
  const bars = Array.from({ length: 24 }, (_, i) => 6 + 64 * Math.exp(-((i - 6) ** 2) / 5) + r() * 8);
  const ticks = [];
  for (let q = 0; q <= qPost * 1.15; q += 100) ticks.push(q);
  return (
    <>
      {bars.map((b, i) => (
        <rect key={i} x={f(X(i) + 2)} y={44} width={f((x1 - x0) / 24 - 4)} height={f(b)} className="dw-wf" />
      ))}
      <line x1={x0} y1={44} x2={x1} y2={44} className="dw-f" />
      <T x={x1} y={36} a="end" s={8}>RAINFALL INTENSITY (IN/HR)</T>
      <line x1={x0} y1={y1} x2={x1} y2={y1} className="dw-l2" />
      <line x1={x0} y1={y0 - 10} x2={x0} y2={y1} className="dw-l2" />
      {ticks.map((q) => {
        const y = Y(q / qPost);
        return (
          <g key={q}>
            <line x1={x0} y1={f(y)} x2={x1} y2={f(y)} className="dw-x" />
            <T x={x0 - 8} y={y + 3} a="end" s={8}>{q}</T>
          </g>
        );
      })}
      {[0, 4, 8, 12, 16, 20, 24].map((t) => (
        <T key={t} x={X(t)} y={y1 + 16} a="middle" s={8}>{t}</T>
      ))}
      <T x={(x0 + x1) / 2} y={y1 + 34} a="middle" s={8}>TIME (HR)</T>
      <T x={40} y={(y0 + y1) / 2} a="middle" s={8} rot={-90}>DISCHARGE (CFS)</T>
      <path d={`${smooth(post)}${smooth([...mit].reverse()).replace("M", "L")}Z`} className="dw-wf" />
      <path d={smooth(pre)} className="dw-l2" strokeDasharray="5 4" />
      <path d={smooth(post)} className="dw-bold dw-d" pathLength={1} />
      <path d={smooth(mit)} className="dw-w dw-wide dw-d dw-d2" pathLength={1} />
      {[[pp, `POST-DEVELOPMENT ${cfs(pp)} CFS`, -1], [pm, `MITIGATED ${cfs(pm)} CFS (−${Math.round((1 - cfs(pm) / cfs(pp)) * 100)}%)`, 1], [pr, `PRE-DEVELOPMENT ${cfs(pr)} CFS`, 1]].map(([p, t, side], i) => (
        <g key={i}>
          <circle cx={f(p[0])} cy={f(p[1])} r={3.5} className={i === 1 ? "dw-w dw-solid" : "dw-l dw-solid"} />
          <Callout x={p[0]} y={p[1]} tx={p[0] + 40 + i * 30} ty={p[1] - 18 * side + (i === 2 ? 34 : 0)}>{t}</Callout>
        </g>
      ))}
      <T x={X(6.8)} y={Y(0.62)} s={8}>DETAINED VOLUME</T>
      <T x={x0 + 4} y={y0 - 16} s={9} c="dw-strong">100-YR, 24-HR DESIGN STORM</T>
    </>
  );
}

function utility({ r, P }) {
  const hy = 230, vx = 470;
  const parcels = [
    [24, 24, 412, 148], [508, 24, 268, 148], [24, 286, 412, 186], [508, 286, 268, 186],
  ];
  const buildings = parcels.flatMap(([x, y, w, h]) =>
    Array.from({ length: 2 }, (_, i) => {
      const bw = 70 + r() * 70, bh = 50 + r() * 50;
      return [x + 20 + i * (w / 2) + r() * (w / 2 - bw - 30), y + 20 + r() * (h - bh - 40), bw, bh];
    })
  );
  const mh = [110, 230, 350, vx + 6, 610, 720];
  return (
    <>
      {buildings.map(([x, y, w, h], i) => (
        <rect key={i} x={f(x)} y={f(y)} width={f(w)} height={f(h)} className="dw-f" fill={P("hatch")} />
      ))}
      {[[hy - 34, hy + 34], [hy - 52, hy + 52]].map(([a, b], k) => (
        <g key={k} className={k ? "dw-x" : "dw-l"}>
          {[a, b].map((y) => (
            <g key={y}>
              <line x1={12} y1={y} x2={vx - 34 - k * 18} y2={y} />
              <line x1={vx + 34 + k * 18} y1={y} x2={788} y2={y} />
            </g>
          ))}
          {[vx - 34 - k * 18, vx + 34 + k * 18].map((x) => (
            <g key={x}>
              <line x1={x} y1={12} x2={x} y2={hy - 34 - k * 18} />
              <line x1={x} y1={hy + 34 + k * 18} x2={x} y2={488} />
            </g>
          ))}
        </g>
      ))}
      <line x1={12} y1={hy - 26} x2={788} y2={hy - 26} className="dw-f" strokeDasharray="1 3" />
      <line x1={vx - 26} y1={12} x2={vx - 26} y2={488} className="dw-f" strokeDasharray="1 3" />
      <line x1={12} y1={hy - 14} x2={788} y2={hy - 14} className="dw-w dw-d" pathLength={1} />
      <line x1={vx - 14} y1={12} x2={vx - 14} y2={488} className="dw-w dw-d" pathLength={1} />
      <line x1={12} y1={hy + 6} x2={788} y2={hy + 6} className="dw-l" strokeDasharray="8 5" />
      <line x1={vx + 6} y1={12} x2={vx + 6} y2={488} className="dw-l" strokeDasharray="8 5" />
      <line x1={12} y1={hy + 22} x2={788} y2={hy + 22} className="dw-w" strokeDasharray="12 4 2 4" />
      <line x1={vx + 22} y1={12} x2={vx + 22} y2={488} className="dw-w" strokeDasharray="12 4 2 4" />
      {[100, 220, 340, 620, 720].map((x) => (
        <g key={x}>
          <line x1={x} y1={hy - 14} x2={x} y2={hy - 62} className="dw-w" />
          <rect x={x - 3} y={hy - 68} width={6} height={6} className="dw-w" />
          <line x1={x + 20} y1={hy + 6} x2={x + 20} y2={hy + 66} className="dw-f" />
        </g>
      ))}
      {mh.map((x) => (
        <circle key={x} cx={x} cy={hy + 6} r={6} className="dw-l dw-solid" />
      ))}
      {[80, 360, 440].map((y) => (
        <circle key={y} cx={vx + 6} cy={y} r={6} className="dw-l dw-solid" />
      ))}
      {[170, 290, 540, 660].map((x) => (
        <Arrow key={x} x1={x} y1={hy + 6} x2={x + 22} y2={hy + 6} c="dw-l" head={4} />
      ))}
      {[[vx - 42, hy + 34], [vx + 34, hy + 34], [vx - 42, hy - 42], [200, hy + 26], [680, hy + 26]].map(([x, y], i) => (
        <rect key={i} x={x} y={y} width={8} height={8} className="dw-w dw-solid" />
      ))}
      {[[vx - 48, hy - 44], [vx + 46, hy + 44]].map(([x, y], i) => (
        <g key={i} className="dw-w">
          <circle cx={x} cy={y} r={4.5} />
          <path d={`M${x - 7} ${y}L${x + 7} ${y}`} />
        </g>
      ))}
      <T x={150} y={hy - 18} s={8}>12&quot; W</T>
      <T x={270} y={hy + 2} s={8}>8&quot; SS</T>
      <T x={560} y={hy + 34} s={8}>24&quot; SD</T>
      <T x={600} y={hy - 30} s={8}>JT</T>
      <T x={vx - 18} y={120} s={8} rot={-90}>12&quot; W</T>
      <T x={240} y={hy + 76} s={8} c="dw-strong">MAIN STREET</T>
      <T x={vx + 64} y={430} s={8} c="dw-strong" rot={-90}>CIVIC AVENUE</T>
      <g className="dw-legend">
        <rect x={28} y={28} width={150} height={100} className="dw-f dw-solid" />
        {[
          ["dw-w", undefined, "WATER MAIN"],
          ["dw-l", "8 5", "SANITARY SEWER"],
          ["dw-w", "12 4 2 4", "STORM DRAIN"],
          ["dw-f", "1 3", "JOINT TRENCH"],
        ].map(([c, d, t], i) => (
          <g key={t}>
            <line x1={38} y1={44 + i * 16} x2={66} y2={44 + i * 16} className={c} strokeDasharray={d} />
            <T x={74} y={47 + i * 16} s={8}>{t}</T>
          </g>
        ))}
        <circle cx={52} cy={112} r={4} className="dw-l dw-solid" />
        <T x={74} y={115} s={8}>MH / CB / FH</T>
      </g>
    </>
  );
}

function watershed({ r }) {
  const field = terrain(r, 0.8);
  const { levels } = niceLevels(field, 18);
  const topo = contours(field, levels, 60, 38);
  const cx = 400 + (r() - 0.5) * 40, cy = 250;
  const bound = blob(r, cx, cy, 330, 200, 0.1, 14);
  const bd = smooth(bound, true);
  const cid = `ws${Math.round(r() * 1e6)}`;
  const ox = cx + (r() - 0.5) * 30;
  const stem = [[ox, 446]];
  for (let y = 420; y > 70; y -= 28) stem.push([stem[stem.length - 1][0] + (r() - 0.5) * 30, y]);
  const streams = [{ pts: stem, d: 0 }];
  const branch = (x, y, ang, len, depth) => {
    const n = Math.max(3, Math.round(len / 20));
    const pts = [[x, y]];
    let a = ang;
    for (let i = 0; i < n; i++) {
      a += (r() - 0.5) * 0.5;
      x += (Math.cos(a) * len) / n;
      y += (Math.sin(a) * len) / n;
      pts.push([x, y]);
    }
    streams.push({ pts, d: depth });
    if (depth < 3)
      for (let k = 1; k < pts.length - 1; k++)
        if (r() < (depth < 2 ? 0.45 : 0.25)) branch(pts[k][0], pts[k][1], a + (r() < 0.5 ? -1 : 1) * (0.6 + r() * 0.5), len * (0.35 + r() * 0.25), depth + 1);
  };
  for (let k = 2; k < stem.length - 1; k += 2) {
    const side = k % 4 === 0 ? -1 : 1;
    branch(stem[k][0], stem[k][1], -Math.PI / 2 + side * (0.9 + r() * 0.4), 150 + r() * 110, 1);
    if (r() < 0.6) branch(stem[k][0], stem[k][1], -Math.PI / 2 - side * (0.9 + r() * 0.4), 110 + r() * 80, 1);
  }
  const divides = [0.3, 0.62].flatMap((fr) => {
    const p = stem[Math.round(fr * (stem.length - 1))];
    return [-1, 1].map((side) => [[p[0] + side * 14, p[1]], [p[0] + side * 150, p[1] - 20 + r() * 40], [p[0] + side * 400, p[1] + (r() - 0.5) * 60]]);
  });
  const dma = [
    [cx - 190, 370, "DMA-1"], [cx + 180, 380, "DMA-2"], [cx - 200, 250, "DMA-3"],
    [cx + 190, 240, "DMA-4"], [cx - 120, 130, "DMA-5"], [cx + 120, 120, "DMA-6"],
  ].map(([x, y, n]) => [x, y, n, (18 + r() * 60).toFixed(1)]);
  const bmps = [0.25, 0.55, 0.8].map((fr) => stem[Math.round(fr * (stem.length - 1))]);
  return (
    <>
      <defs>
        <clipPath id={cid}>
          <path d={bd} />
        </clipPath>
      </defs>
      <g className="dw-fade">
        {topo.map((c) => (
          <path key={c.level} d={c.d} className="dw-x" />
        ))}
      </g>
      <path d={bd} className="dw-wf3" />
      <g clipPath={`url(#${cid})`}>
        {divides.map((d, i) => (
          <path key={i} d={smooth(d)} className="dw-l2" strokeDasharray="6 4" />
        ))}
        {streams.map((s, i) => (
          <path
            key={i}
            d={smooth(s.pts)}
            className={`dw-w ${s.d < 2 ? "dw-d" : ""}`}
            pathLength={s.d < 2 ? 1 : undefined}
            style={{ strokeWidth: [2.4, 1.5, 1, 0.7][s.d] }}
          />
        ))}
      </g>
      <path d={bd} className="dw-bold" strokeDasharray="14 5 3 5" />
      {bmps.map(([x, y], i) => (
        <g key={i}>
          <ellipse cx={f(x + 26)} cy={f(y)} rx={20} ry={11} className="dw-w" strokeDasharray="2 3" />
          <T x={x + 52} y={y + 3} s={8}>{["INFILTRATION GALLERY", "RECHARGE BASIN", "BIORETENTION"][i]}</T>
        </g>
      ))}
      {dma.map(([x, y, n, ac]) => (
        <g key={n}>
          <T x={x} y={y} a="middle" s={10} c="dw-strong">{n}</T>
          <T x={x} y={y + 13} a="middle" s={8}>{`${ac} AC`}</T>
        </g>
      ))}
      <circle cx={f(ox)} cy={446} r={6} className="dw-w dw-solid" />
      <T x={ox + 12} y={450} s={9} c="dw-strong">POC-1 OUTFALL</T>
      <T x={30} y={36} s={8}>— · — WATERSHED DIVIDE   - - - SUBBASIN   —— STREAM</T>
    </>
  );
}

function park({ r }) {
  const shoreY = (x) => 488 - (x - 430) * 0.8 + 14 * Math.sin(x / 40);
  const inWater = (x, y) => x > 430 && y > shoreY(x) - 10;
  const shore = Array.from({ length: 19 }, (_, i) => [430 + i * 20, shoreY(430 + i * 20)]);
  const water = `${smooth(shore)}L788 488L430 488Z`;
  const marsh = shore.map(([x, y]) => [x - 10, y - 16]);
  const lawn = blob(r, 280, 230, 130, 78, 0.1);
  const inLawn = (x, y) => ((x - 280) / 160) ** 2 + ((y - 230) / 105) ** 2 < 1;
  const prom = [[20, 410], [160, 360], [300, 360], [440, 320], [560, 240], [690, 150], [780, 120]];
  const loop = blob(r, 280, 230, 175, 115, 0.05);
  const gardens = [[460, 200, 34, 18], [150, 140, 30, 16], [380, 400, 36, 16]].map(([x, y, a, b]) => blob(r, x, y, a, b, 0.2));
  const trees = [];
  for (let k = 0; k < 260 && trees.length < 75; k++) {
    const x = 30 + r() * 740, y = 30 + r() * 440;
    if (inWater(x, y) || inLawn(x, y) || (x < 190 && y < 140)) continue;
    const rad = 7 + r() * 10;
    if (trees.some((t) => Math.hypot(t[0] - x, t[1] - y) < t[2] + rad)) continue;
    trees.push([x, y, rad]);
  }
  return (
    <>
      <path d={water} className="dw-wf" />
      {Array.from({ length: 16 }, (_, i) => {
        const x = 560 + (i % 4) * 54 + (i % 2) * 20, y = 330 + Math.floor(i / 4) * 40;
        return inWater(x, y) ? <path key={i} className="dw-w dw-thin" d={`M${x} ${y}q8 -5 16 0q8 5 16 0`} /> : null;
      })}
      <path d={smooth(marsh)} className="dw-w" strokeDasharray="2 4" />
      <path d={smooth(shore)} className="dw-l dw-d" pathLength={1} />
      <path d={smooth(lawn, true)} className="dw-l2" />
      {gardens.map((g, i) => (
        <path key={i} d={smooth(g, true)} className="dw-w dw-wf3" />
      ))}
      {trees.map(([x, y, rad], i) => (
        <Canopy key={i} x={x} y={y} r={rad} />
      ))}
      <path d={smooth(loop, true)} className="dw-path-o" style={{ strokeWidth: 9 }} />
      <path d={smooth(loop, true)} className="dw-path-i" style={{ strokeWidth: 7 }} />
      <path d={smooth(prom)} className="dw-path-o" style={{ strokeWidth: 15 }} />
      <path d={smooth(prom)} className="dw-path-i" style={{ strokeWidth: 12 }} />
      <g transform="rotate(32 600 330)">
        <rect x={560} y={322} width={170} height={14} className="dw-l dw-solid" />
        {Array.from({ length: 21 }, (_, i) => (
          <line key={i} x1={564 + i * 8} y1={322} x2={564 + i * 8} y2={336} className="dw-f" />
        ))}
      </g>
      <g>
        {Array.from({ length: 6 }, (_, i) =>
          Array.from({ length: 5 }, (_, j) => (
            <rect key={`${i}${j}`} x={40 + i * 22} y={40 + j * 18} width={20} height={16} className="dw-x" />
          ))
        )}
      </g>
      <T x={280} y={234} a="middle" s={11} c="dw-strong">GREAT LAWN</T>
      <T x={106} y={136} a="middle" s={8}>ENTRY PLAZA</T>
      <T x={460} y={176} a="middle" s={8}>RAIN GARDEN</T>
      <T x={650} y={395} s={8} rot={32}>BOARDWALK</T>
      <T x={700} y={440} a="middle" s={10} c="dw-strong">BAY</T>
      <T x={520} y={432} s={8} rot={-38}>TIDAL MARSH EDGE</T>
      <T x={96} y={396} s={8} rot={-16}>PROMENADE</T>
    </>
  );
}

function site({ r, P }) {
  const cx = 380, cy = 240, a = 215, b = 128;
  const loop = Array.from({ length: 16 }, (_, i) => {
    const t = (i / 16) * Math.PI * 2;
    return [cx + Math.cos(t) * a * (1 + (r() - 0.5) * 0.05), cy + Math.sin(t) * b * (1 + (r() - 0.5) * 0.05)];
  });
  const bound = [[40, 40], [400, 34 + r() * 20], [760, 50], [770, 250], [748, 446], [400, 458], [52, 452], [34, 250]];
  const lots = [];
  for (let k = 0; k < 40; k++) {
    const t = (k / 40) * Math.PI * 2;
    if (Math.abs(t - Math.PI / 2) < 0.22) continue;
    const ox = cx + Math.cos(t) * (a + 40), oy = cy + Math.sin(t) * (b + 40);
    if (ox > 600 && oy < 150) continue;
    if (ox < 190 && oy > 330) continue;
    const deg = (Math.atan2(Math.sin(t) * a, Math.cos(t) * b) * 180) / Math.PI;
    lots.push([ox, oy, deg]);
  }
  const commons = blob(r, cx, cy, 120, 58, 0.12);
  const basin = blob(r, 120, 392, 58, 36, 0.15);
  const conserv = [[600, 62], [748, 62], [752, 200], [690, 196], [640, 150], [606, 120]];
  return (
    <>
      <path d={poly(bound)} className="dw-bold" strokeDasharray="16 5 3 5" />
      <path d={smooth(conserv, true)} fill={P("hatch")} className="dw-f" />
      <T x={686} y={132} a="middle" s={8} c="dw-strong">CONSERVED</T>
      <T x={686} y={144} a="middle" s={8}>HABITAT</T>
      {[1, 0.72, 0.44].map((s, i) => (
        <path
          key={s}
          d={smooth(basin.map(([x, y]) => [120 + (x - 120) * s, 392 + (y - 392) * s]), true)}
          className={i ? "dw-w dw-thin" : "dw-w dw-wf3"}
        />
      ))}
      <T x={120} y={448} a="middle" s={8}>DETENTION / INFILTRATION</T>
      <path d={smooth(commons, true)} className="dw-l2" />
      <path d={smooth(blob(r, cx + 40, cy + 6, 60, 16, 0.2), true)} className="dw-w dw-wf3" />
      <T x={cx - 40} y={cy - 10} a="middle" s={10} c="dw-strong">THE COMMONS</T>
      <T x={cx + 40} y={cy + 34} a="middle" s={8}>BIORETENTION SPINE</T>
      {Array.from({ length: 14 }, (_, i) => {
        const t = (i / 14) * Math.PI * 2;
        return <Canopy key={i} x={cx + Math.cos(t) * (a - 62)} y={cy + Math.sin(t) * (b - 40)} r={8 + (i % 3) * 2} />;
      })}
      <path d={smooth(loop, true)} className="dw-path-o" style={{ strokeWidth: 20 }} />
      <path d={smooth(loop, true)} className="dw-path-i dw-d" pathLength={1} style={{ strokeWidth: 16 }} />
      <path d={`M${cx} ${cy + b}L${cx} 456`} className="dw-path-o" style={{ strokeWidth: 20 }} />
      <path d={`M${cx} ${cy + b - 6}L${cx} 458`} className="dw-path-i" style={{ strokeWidth: 16 }} />
      {lots.map(([x, y, deg], i) => (
        <g key={i} transform={`translate(${f(x)} ${f(y)}) rotate(${f(deg)})`}>
          <rect x={-15} y={-22} width={30} height={44} className="dw-f" />
          <rect x={-9} y={-16} width={18} height={20} className="dw-l2" fill={P("hatch")} />
        </g>
      ))}
      <path d={smooth(blob(r, cx, cy, a + 110, b + 100, 0.04), true)} className="dw-f" strokeDasharray="3 5" />
      <T x={cx + 12} y={440} s={8}>ENTRY</T>
      <T x={46} y={70} s={9} c="dw-strong">{`${lots.length} RESIDENTIAL LOTS · 38% OPEN SPACE`}</T>
      <T x={46} y={84} s={8}>- - - PERIMETER TRAIL</T>
    </>
  );
}

const DRAW = { grading, bioswale, floodplain, street, cutfill, hydrograph, utility, watershed, park, site };

/* ---------- sheet chrome ---------- */

function NorthArrow() {
  return (
    <g transform="translate(748 56)">
      <circle r={16} className="dw-f dw-solid" />
      <path d="M0 -12L5 6L0 2L-5 6Z" className="dw-l dw-fillw" />
      <T x={0} y={-20} a="middle" s={8} c="dw-keep">N</T>
    </g>
  );
}

function ScaleBar() {
  return (
    <g transform="translate(30 452)">
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={i * 22} y={0} width={22} height={5} className={i % 2 ? "dw-f dw-solid" : "dw-f dw-fillw"} />
      ))}
      <T x={0} y={18} s={7} c="dw-keep">0</T>
      <T x={44} y={18} a="middle" s={7} c="dw-keep">50</T>
      <T x={88} y={18} a="middle" s={7} c="dw-keep">100 FT</T>
    </g>
  );
}

function TitleBlock({ code, label }) {
  return (
    <g className="dw-tb">
      <rect x={566} y={446} width={210} height={32} className="dw-f dw-solid" />
      <line x1={630} y1={446} x2={630} y2={478} className="dw-f" />
      <T x={574} y={467} s={11} c="dw-keep dw-strong">{code}</T>
      <T x={638} y={459} s={7} c="dw-keep">{label.toUpperCase().slice(0, 28)}</T>
      <T x={638} y={471} s={7} c="dw-keep">CONCEPT · NOT FOR CONSTRUCTION</T>
    </g>
  );
}

/**
 * A single drawing sheet.
 * mode: "card" (linework only, for previews) | "full" (complete sheet with annotations)
 */
export function Plate({ kind, seed = 1, variant, code = "C-100", label = "", mode = "full", className = "" }) {
  const u = useId().replace(/[^a-zA-Z0-9]/g, "");
  const P = (n) => `url(#${n}-${u})`;
  const body = useMemo(
    () => DRAW[kind]({ r: rng(seed * 7919 + kind.length), P: (n) => `url(#${n}-${u})`, variant }),
    [kind, seed, variant, u]
  );
  const ref = useRef(null);
  const card = mode === "card";
  const [drawn, setDrawn] = useState(card);
  useEffect(() => {
    const el = ref.current;
    if (!el || card) return undefined;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setDrawn(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [card]);

  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${W} ${H}`}
      className={`dw-plate dw-${mode} ${drawn ? "is-drawn" : ""} ${className}`}
      preserveAspectRatio={mode === "full" ? "xMidYMid meet" : "xMidYMid slice"}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <pattern id={`grid-${u}`} width={20} height={20} patternUnits="userSpaceOnUse">
          <path d="M20 0L0 0L0 20" className="dw-grid" />
        </pattern>
        <pattern id={`hatch-${u}`} width={8} height={8} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1={0} y1={0} x2={0} y2={8} className="dw-hatch" />
        </pattern>
        <pattern id={`hatch2-${u}`} width={8} height={8} patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
          <line x1={0} y1={0} x2={0} y2={8} className="dw-hatch dw-hatch-w" />
        </pattern>
        <pattern id={`dots-${u}`} width={6} height={6} patternUnits="userSpaceOnUse">
          <circle cx={3} cy={3} r={0.8} className="dw-dot dw-dot-f" />
        </pattern>
        <pattern id={`gravel-${u}`} width={12} height={10} patternUnits="userSpaceOnUse">
          <circle cx={3} cy={3} r={2.2} className="dw-x" />
          <circle cx={9} cy={8} r={1.8} className="dw-x" />
        </pattern>
      </defs>
      <rect width={W} height={H} className="dw-bg" />
      <rect width={W} height={H} fill={P("grid")} />
      {body}
      {!card && (
        <>
          <rect x={12} y={12} width={776} height={476} className="dw-f" fill="none" />
          {PLANS.has(kind) && <NorthArrow />}
          {PLANS.has(kind) && <ScaleBar />}
          <TitleBlock code={code} label={label} />
        </>
      )}
    </svg>
  );
}
