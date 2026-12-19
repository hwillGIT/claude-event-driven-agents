// Cross-hatch renderer for the Anatomy isometric kit.
// Each shade bucket from extrude() is filled with an engraving-style hatch whose
// density follows light exposure. Hatch directions follow the isometric axes
// (30 and 150 degrees from horizontal); the top face stays blank paper.
import { tenth, attrs, escape } from "./style-core.mjs";

const INK = { hi: "#1a1a1a", mid: "#444", lo: "#777", faint: "#bbb" };
const PAPER = "#faf8f5";
const WEIGHT = 0.8;       // outline / line weight (px)
const HATCH_WEIGHT = 0.6; // hatch stroke weight (px)

// Per shade bucket: perpendicular line spacing (px) and which isometric directions.
// Direction "a" runs along 30deg, "b" along 150deg.
const LEVELS = [
  { spacing: 3,  dirs: ["a", "b"] }, // shade 0: dense cross-hatch
  { spacing: 5,  dirs: ["a", "b"] }, // shade 1: medium cross-hatch
  { spacing: 6,  dirs: ["a"] },      // shade 2: light single hatch
  { spacing: 10, dirs: ["b"] },      // shade 3: very sparse single hatch
];

// A pattern tile is a square p x p drawn with a horizontal and/or vertical line,
// then sheared by patternTransform so tile-x runs along 30deg and tile-y along
// 150deg. The axes are 120deg apart, so adjacent lines of one family sit
// p*sin(120deg) apart perpendicularly; solving for the requested spacing gives p.
// This keeps the pattern seamless (no rotated-tile phase breaks at tile edges).
const A30 = (30 * Math.PI) / 180;
const SIN120 = Math.sin((120 * Math.PI) / 180);
const SHEAR = [Math.cos(A30), Math.sin(A30), -Math.cos(A30), Math.sin(A30), 0, 0].map(tenthPrecise).join(" ");

function tenthPrecise(v) { return Math.round(v * 1000) / 1000; }

function patternFor(level, i) {
  const p = tenthPrecise(level.spacing / SIN120);
  const sw = tenthPrecise(HATCH_WEIGHT / SIN120); // compensate shear thinning
  const half = tenth(p / 2);
  const line = (d) => `<path d="${d}"${attrs({ stroke: INK.hi, "stroke-width": sw, fill: "none" })}/>`;
  const strokes = level.dirs.map((dir) =>
    dir === "a" ? line(`M0 ${half}H${p}`) : line(`M${half} 0V${p}`)).join("");
  return `<pattern${attrs({
    id: `hatch-${i}`, width: p, height: p, patternUnits: "userSpaceOnUse",
    patternTransform: `matrix(${SHEAR})`,
  })}>${strokes}</pattern>`;
}

const pt = (p) => (Array.isArray(p) ? p : [p.x, p.y]);
const tone = (opts, fallback = "hi") => INK[opts.tone] ?? opts.stroke ?? INK[fallback];
const stroke = (d, extra) =>
  d ? `<path d="${escape(d)}"${attrs({ fill: "none", ...extra })}/>` : "";

function solidSvg(paths, opts = {}) {
  const { fill, outline, crease, top, shades = [], bevel } = paths;
  const line = { stroke: INK.hi, "stroke-width": WEIGHT, "stroke-linejoin": "round", "stroke-linecap": "round" };
  const body = [
    // opaque paper underlay so hatch gaps occlude whatever is behind the solid
    fill && `<path d="${escape(fill)}"${attrs({ fill: PAPER })}/>`,
    ...shades.map((d, i) => d && `<path d="${escape(d)}"${attrs({ fill: `url(#hatch-${i})` })}/>`),
    top && `<path d="${escape(top)}"${attrs({ fill: PAPER })}/>`,
    stroke(bevel, { ...line, stroke: INK.lo, "stroke-width": WEIGHT * 0.75 }),
    stroke(crease, { ...line, stroke: INK.mid }),
    stroke(outline, line),
  ].filter(Boolean).join("");
  return `<g${attrs({ class: `hatch-solid${opts.class ? " " + opts.class : ""}`, opacity: opts.opacity })}>${body}</g>`;
}

function lineSvg(d, opts = {}) {
  return stroke(d, {
    class: "hatch-line", stroke: tone(opts), "stroke-width": opts.width ?? WEIGHT,
    "stroke-dasharray": opts.dash, "stroke-linecap": "round", "stroke-linejoin": "round",
    opacity: opts.opacity,
  });
}

function dotsSvg(points, opts = {}) {
  const r = opts.r ?? 1.2;
  const dots = points.map((p) => {
    const [x, y] = pt(p);
    return `<circle cx="${tenth(x)}" cy="${tenth(y)}" r="${r}"/>`;
  }).join("");
  return `<g${attrs({ class: "hatch-dots", fill: tone(opts, "mid"), opacity: opts.opacity })}>${dots}</g>`;
}

function wireSvg(from, to, opts = {}) {
  const [x1, y1] = pt(from);
  const [x2, y2] = pt(to);
  return lineSvg(`M${tenth(x1)} ${tenth(y1)}L${tenth(x2)} ${tenth(y2)}`, { tone: "mid", dash: "3 2", ...opts });
}

const defs = () => LEVELS.map(patternFor).join("");

const css = () => [
  `.style-hatch{background:${PAPER}}`,
  `.style-hatch .hatch-line,.style-hatch .hatch-solid path{vector-effect:non-scaling-stroke}`,
].join("\n");

const theme = {
  name: "hatch",
  label: "Cross-hatch",
  description: "Pen-and-ink cross-hatching on warm paper; shade density follows light exposure.",
  tokens: {
    page: PAPER,
    paper: PAPER,
    "shade-0": "url(#hatch-0)",
    "shade-1": "url(#hatch-1)",
    "shade-2": "url(#hatch-2)",
    "shade-3": "url(#hatch-3)",
    top: PAPER,
    ...INK,
    weight: `${WEIGHT}px`,
  },
  config: { angles: [30, 150], spacing: LEVELS.map((l) => l.spacing), lineWeight: WEIGHT, hatchWeight: HATCH_WEIGHT },
};

export const renderer = { name: "hatch", solidSvg, lineSvg, dotsSvg, wireSvg, defs, css, theme };
export default renderer;
