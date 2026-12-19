// Neon glow renderer: dark silhouettes with glowing edges, like neon tubes in a dark room.
// Tron / cyberpunk look: near-black faces, cyan tube outlines, hot pink accent for `lit`.
import { tenth, attrs, escape } from "./style-core.mjs";

const CYAN = "#00f0ff";
const PINK = "#ff2d7b";
const BODY = "#0a0a12";
// Barely visible blue-grey tints for the four shade buckets (0 = darkest).
const SHADE_TINTS = ["#0b0b16", "#0d0d1a", "#10101e", "#131322"];

const glow = (lit) => (lit ? "url(#neon-glow-strong)" : "url(#neon-glow)");
const ink = (lit) => (lit ? `var(--anatomy-lit,${PINK})` : `var(--anatomy-hi,${CYAN})`);

// Accept [x, y] pairs or {x, y} objects.
const xy = (p) => (Array.isArray(p) ? p : [p.x, p.y]);
const num = (v, fallback) => (Number.isFinite(Number(v)) ? Number(v) : fallback);

// A glowing tube: faint wide halo underneath, crisp bright core on top.
function tube(d, { lit = false, weight = 1, opacity = 1, dash, cap = "round" } = {}) {
  if (!d) return "";
  const core = attrs({
    d,
    fill: "none",
    stroke: ink(lit),
    "stroke-width": tenth(weight),
    "stroke-linecap": cap,
    "stroke-linejoin": "round",
    "stroke-dasharray": dash,
    opacity: opacity < 1 ? tenth(opacity * 100) / 100 : undefined,
    filter: glow(lit),
    class: lit ? "neon-edge neon-lit" : "neon-edge",
  });
  return `<path${core}/>`;
}

function face(d, fill, extra = {}) {
  if (!d) return "";
  return `<path${attrs({ d, fill, stroke: "none", ...extra })}/>`;
}

function solidSvg(paths, opts = {}) {
  const { fill, outline, crease, top, shades = [], bevel } = paths;
  const lit = !!opts.lit;
  const out = [];
  // 1. Silhouette: near-black hull so the figure reads as a dark body.
  out.push(face(fill, `var(--anatomy-paper,${BODY})`, { class: "neon-body" }));
  // 2. Side faces: almost invisible blue-grey tints for a hint of volume.
  shades.forEach((d, i) => {
    const tint = SHADE_TINTS[Math.min(i, SHADE_TINTS.length - 1)];
    out.push(face(d, `var(--anatomy-shade-${i},${tint})`, { class: `neon-shade neon-shade-${i}` }));
  });
  // 3. Top face: the faintest lift, so it catches a little more of the room.
  out.push(face(top, "var(--anatomy-top,#18183a)", { opacity: 0.55, class: "neon-top" }));
  // 4. Tube edges: creases are dimmer, outline is the full-strength neon.
  out.push(tube(crease, { lit, weight: 1, opacity: 0.45 }));
  out.push(tube(outline, { lit, weight: num(opts.weight, 1) }));
  // 5. Bevel catches a thin hot highlight (kept subtle, no glow stacking).
  if (bevel) {
    out.push(`<path${attrs({
      d: bevel, fill: "none", stroke: lit ? "#ffd0e2" : "#c8ffff",
      "stroke-width": "0.5", "stroke-linecap": "round", opacity: 0.6, class: "neon-bevel",
    })}/>`);
  }
  return out.join("");
}

function lineSvg(d, opts = {}) {
  return tube(d, {
    lit: !!opts.lit,
    weight: num(opts.weight, 1),
    opacity: num(opts.opacity, 1),
    dash: opts.dash,
  });
}

function dotsSvg(points = [], opts = {}) {
  const lit = !!opts.lit;
  const r = num(opts.r, 1.4);
  const body = points.map((p) => {
    const [x, y] = xy(p);
    return `<circle${attrs({ cx: tenth(x), cy: tenth(y), r: tenth(r) })}/>`;
  }).join("");
  if (!body) return "";
  return `<g${attrs({
    fill: ink(lit), stroke: "none", filter: glow(lit),
    class: lit ? "neon-dots neon-lit" : "neon-dots",
  })}>${body}</g>`;
}

function wireSvg(from, to, opts = {}) {
  const [x1, y1] = xy(from);
  const [x2, y2] = xy(to);
  const d = `M${tenth(x1)} ${tenth(y1)}L${tenth(x2)} ${tenth(y2)}`;
  // Wires are thin cables: dashed-free, slightly dimmer than structural edges.
  return tube(d, {
    lit: !!opts.lit,
    weight: num(opts.weight, 1),
    opacity: num(opts.opacity, 0.85),
    dash: opts.dash,
  });
}

// Filter recipe: blur the source, knock the sharp source out of the blur so only the
// outer halo remains (feComposite out), then merge halo + original on top.
const glowFilter = (id, std, flood) =>
  `<filter id="${id}" x="-50%" y="-50%" width="200%" height="200%" color-interpolation-filters="sRGB">` +
  `<feGaussianBlur in="SourceGraphic" stdDeviation="${std}" result="blur"/>` +
  `<feFlood flood-color="${flood}" flood-opacity="0.9" result="tint"/>` +
  `<feComposite in="tint" in2="blur" operator="in" result="tinted"/>` +
  `<feComposite in="tinted" in2="SourceGraphic" operator="out" result="halo"/>` +
  `<feMerge><feMergeNode in="halo"/><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>` +
  `</filter>`;

function defs() {
  return glowFilter("neon-glow", 2, CYAN) + glowFilter("neon-glow-strong", 4, PINK);
}

function css() {
  return [
    `.iso.style-neon{color-scheme:dark}`,
    `.iso.style-neon .neon-edge{vector-effect:non-scaling-stroke}`,
    `.iso.style-neon .neon-lit{animation:neon-flicker 4.5s infinite steps(1,end)}`,
    `@keyframes neon-flicker{0%,92%,96%,100%{opacity:1}94%{opacity:.78}98%{opacity:.88}}`,
    `@media (prefers-reduced-motion:reduce){.iso.style-neon .neon-lit{animation:none}}`,
    `.iso.style-neon text{fill:var(--anatomy-hi,${CYAN});font-family:ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.04em}`,
  ].join("\n");
}

const theme = {
  name: "neon",
  label: "Neon Glow",
  description: "Dark silhouettes with glowing cyan tube edges and hot pink accents.",
  tokens: {
    page: "#050510",
    card: "#0a0a18",
    paper: "#0a0a18",
    "shade-0": "#08081a",
    "shade-1": "#0c0c20",
    "shade-2": "#101026",
    "shade-3": "#14142c",
    top: "#18183a",
    hi: CYAN,
    mid: "#0088aa",
    lo: "#004466",
    faint: "#002233",
    lit: PINK,
    weight: "1px",
    halo: CYAN,
    "halo-opacity": "0.15",
  },
  config: { glow: 2, glowStrong: 4, lineWeight: 1 },
};

export const renderer = { name: "neon", solidSvg, lineSvg, dotsSvg, wireSvg, defs, css, theme };
export default renderer;
