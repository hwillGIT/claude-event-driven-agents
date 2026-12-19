// Woodcut / linocut renderer for the Anatomy isometric kit.
// Bold black ink shapes with rough-edged white lines gouged out of them, printed on
// warm aged paper. Shade logic is inverted from a lit render: darkest bucket = most ink,
// lighter buckets = more carved away. The top face is bare paper with a faint ink wash.
import { tenth, attrs, escape } from "./style-core.mjs";

const INK = { hi: "#0a0804", mid: "#3a3020", lo: "#6a5a40", faint: "#a09070" };
const SOLID = "#1a1008";   // shade-0 ink
const SOLID_2 = "#2a2018"; // slightly lighter ink (shade-1 base, wash)
const PAPER = "#f4ece0";
const PAGE = "#f0e8d8";
const GRAIN = "#5a4028";
const WEIGHT = 1.5;

// Carved-line density per shade bucket. Bucket 0 is uncarved solid ink.
// `gap` = distance between gouges (px), `cut` = width of each gouge (px).
const CARVES = [
  null,
  { base: SOLID_2, gap: 6, cut: 0.8, dash: "11 2 6 1.5" },
  { base: SOLID_2, gap: 4, cut: 1.5, dash: "9 2.5 5 1.5" },
  { base: SOLID_2, gap: 3.6, cut: 2.6, dash: "7 3 4 2" },
];

const pt = (p) => (Array.isArray(p) ? p : [p.x, p.y]);
const tone = (opts, fallback = "hi") => INK[opts.tone] ?? opts.stroke ?? INK[fallback];
const num = (v, d) => (Number.isFinite(Number(v)) ? Number(v) : d);
const path = (d, extra) => (d ? `<path d="${escape(d)}"${attrs(extra)}/>` : "");

// One gouge tile: an ink rectangle with a paper-coloured, irregularly dashed cut across it.
// Rotated -30deg so the cuts run along the isometric axis, like a hand chisel following form.
function carvePattern(c, i) {
  const { gap, cut, dash, base } = c;
  const mid = tenth(gap / 2);
  return `<pattern${attrs({
    id: `woodcut-carve-${i}`, width: 24, height: gap, patternUnits: "userSpaceOnUse",
    patternTransform: "rotate(-30)",
  })}><rect${attrs({ width: 24, height: gap, fill: base })}/>`
    + `<path${attrs({
      d: `M0 ${mid}H24`, stroke: PAPER, "stroke-width": cut, fill: "none",
      "stroke-dasharray": dash, "stroke-linecap": "round",
    })}/></pattern>`;
}

function solidSvg(paths, opts = {}) {
  const { fill, outline, crease, top, shades = [], bevel } = paths;
  const ink = opts.lit ? `var(--anatomy-lit,${PAPER})` : `var(--anatomy-hi,${INK.hi})`;
  const line = {
    fill: "none", stroke: ink, "stroke-width": num(opts.weight, WEIGHT),
    "stroke-linejoin": "round", "stroke-linecap": "round",
  };
  const body = [
    // Opaque paper underlay (carved gaps must occlude what is behind), then faint wood grain.
    path(fill, { fill: `var(--anatomy-paper,${PAPER})` }),
    path(fill, { fill: "url(#woodgrain)" }),
    ...shades.map((d, i) => path(d, {
      fill: i === 0 ? `var(--anatomy-shade-0,${SOLID})` : `url(#woodcut-carve-${Math.min(i, 3)})`,
      class: `woodcut-shade woodcut-shade-${i}`,
    })),
    // Top face: bare paper plus a faint ink wash, as if the block was barely inked there.
    path(top, { fill: `var(--anatomy-paper,${PAPER})`, class: "woodcut-top" }),
    path(top, { fill: SOLID_2, opacity: 0.12 }),
    // Bevel is a carved highlight: a thin paper-coloured cut through the ink.
    path(bevel, { ...line, stroke: PAPER, "stroke-width": 0.7, opacity: 0.85 }),
    // Rough carved edges: the outline and creases are displaced by the carve filter.
    `<g filter="url(#woodcut-edge)">${path(crease, { ...line, stroke: INK.mid, "stroke-width": 1 })}${path(outline, line)}</g>`,
  ].filter(Boolean).join("");
  return `<g${attrs({ class: `woodcut-solid${opts.class ? " " + opts.class : ""}`, opacity: opts.opacity })}>${body}</g>`;
}

function lineSvg(d, opts = {}) {
  return path(d, {
    class: "woodcut-line", fill: "none", stroke: tone(opts),
    "stroke-width": opts.width ?? WEIGHT, "stroke-dasharray": opts.dash,
    "stroke-linecap": "round", "stroke-linejoin": "round",
    opacity: opts.opacity, filter: "url(#woodcut-edge)",
  });
}

// Dots are punched gouges: slightly oversized, filtered so the edge is ragged.
function dotsSvg(points, opts = {}) {
  const r = num(opts.r, 1.6);
  const dots = points.map((p) => {
    const [x, y] = pt(p);
    return `<circle cx="${tenth(x)}" cy="${tenth(y)}" r="${r}"/>`;
  }).join("");
  return `<g${attrs({ class: "woodcut-dots", fill: tone(opts, "hi"), opacity: opts.opacity, filter: "url(#woodcut-edge)" })}>${dots}</g>`;
}

function wireSvg(from, to, opts = {}) {
  const [x1, y1] = pt(from);
  const [x2, y2] = pt(to);
  return lineSvg(`M${tenth(x1)} ${tenth(y1)}L${tenth(x2)} ${tenth(y2)}`, { tone: "mid", dash: "5 2 2 2", ...opts });
}

function defs() {
  // userSpaceOnUse filter regions so perfectly horizontal/vertical strokes (zero-size bbox) still render.
  const region = `filterUnits="userSpaceOnUse" x="-4000" y="-4000" width="8000" height="8000"`;
  return [
    // Woodgrain: parallel lines at ~15deg, barely visible, sits under the ink.
    `<pattern${attrs({ id: "woodgrain", width: 40, height: 5, patternUnits: "userSpaceOnUse", patternTransform: "rotate(15)" })}>`
      + `<path d="M0 1.2H40M0 3.8H26" stroke="${GRAIN}" stroke-width="0.4" opacity="0.07" fill="none"/></pattern>`,
    // rough-edge: general-purpose ragged edge for anything that wants a heavier cut.
    `<filter id="rough-edge" ${region}><feTurbulence type="turbulence" baseFrequency="0.04" numOctaves="2" seed="7" result="n"/>`
      + `<feDisplacementMap in="SourceGraphic" in2="n" scale="1.5" xChannelSelector="R" yChannelSelector="G"/></filter>`,
    // woodcut-edge: finer, subtler (about 0.5-1px) displacement for outlines so shapes stay legible.
    `<filter id="woodcut-edge" ${region}><feTurbulence type="turbulence" baseFrequency="0.09" numOctaves="2" seed="3" result="n"/>`
      + `<feDisplacementMap in="SourceGraphic" in2="n" scale="1" xChannelSelector="R" yChannelSelector="G"/></filter>`,
    ...CARVES.map((c, i) => c && carvePattern(c, i)),
  ].filter(Boolean).join("");
}

const css = () => [
  `.iso.style-woodcut{background:var(--anatomy-page,${PAGE})}`,
  `.iso.style-woodcut .woodcut-line,.iso.style-woodcut .woodcut-solid path{vector-effect:non-scaling-stroke}`,
  `.iso.style-woodcut text{fill:var(--anatomy-hi,${INK.hi});font-family:Georgia,"Times New Roman",serif;font-weight:700;letter-spacing:.02em}`,
].join("\n");

const theme = {
  name: "woodcut",
  label: "Woodcut",
  description: "Hand-carved woodblock print: bold ink shapes, gouged white lines, aged paper.",
  tokens: {
    page: PAGE,
    card: "#f4ece0",
    paper: PAPER,
    "shade-0": SOLID,
    "shade-1": SOLID_2,
    "shade-2": "#4a3828",
    "shade-3": "#7a6848",
    top: "#c8b898",
    ...INK,
    lit: PAPER,
    weight: `${WEIGHT}px`,
  },
  config: { lineWeight: WEIGHT, grainAngle: 15, carveAngle: -30, carves: CARVES.map((c) => c && c.gap) },
};

export const renderer = { name: "woodcut", solidSvg, lineSvg, dotsSvg, wireSvg, defs, css, theme };
export default renderer;
