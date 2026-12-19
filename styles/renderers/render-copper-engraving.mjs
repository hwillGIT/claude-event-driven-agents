// Copper engraving renderer for the Anatomy isometric kit.
// Mimics copperplate intaglio prints: fine parallel burin lines whose density conveys
// tone, in sepia ink on cream paper (18th-century plates, patent drawings, banknotes).
// Shade 0/1 are cross-hatched (30deg + 120deg), shade 2/3 use a single direction,
// and the top face is left as bare paper.
import { tenth, attrs, escape } from "./style-core.mjs";

const INK = { hi: "#2a1f10", mid: "#5a4a30", lo: "#8a7a60", faint: "#c0b090" };
const PAPER = "#faf5eb";
const PAGE = "#f5f0e6";
const WEIGHT = 0.5;
const ANGLE = 30;       // primary burin direction
const CROSS_ANGLE = 120; // cross-hatch direction

// Primary set: spacing (px) and stroke (px) per tone level, darkest first.
const PRIMARY = [
  { id: "engrave-0", spacing: 1.5, stroke: 0.3 },
  { id: "engrave-1", spacing: 2.5, stroke: 0.3 },
  { id: "engrave-2", spacing: 4, stroke: 0.25 },
  { id: "engrave-3", spacing: 7, stroke: 0.2 },
];
// Cross set at 120deg, used only for shade 0 and 1 (shade 1 gets the wider spacing).
const CROSS = [
  { id: "engrave-x0", spacing: 2, stroke: 0.3 },
  { id: "engrave-x1", spacing: 3.5, stroke: 0.25 },
];

// Which patterns overlay each shade bucket (0 = darkest).
const LAYERS = [
  ["engrave-0", "engrave-x0"],
  ["engrave-1", "engrave-x1"],
  ["engrave-2"],
  ["engrave-3"],
];

// A tile is one horizontal burin line; patternTransform rotates the whole lattice.
// The tile spans a full period vertically so the pattern repeats seamlessly.
function pattern({ id, spacing, stroke }, angle) {
  const y = tenth(spacing / 2);
  return `<pattern${attrs({
    id, width: spacing, height: spacing, patternUnits: "userSpaceOnUse",
    patternTransform: `rotate(${angle})`,
  })}><line${attrs({
    x1: 0, y1: y, x2: spacing, y2: y, stroke: INK.hi, "stroke-width": stroke, "stroke-linecap": "butt",
  })}/></pattern>`;
}

const xy = (p) => (Array.isArray(p) ? p : [p.x, p.y]);
const tone = (opts, fallback = "hi") => INK[opts.tone] ?? opts.stroke ?? INK[fallback];
const stroke = (d, extra) => (d ? `<path d="${escape(d)}"${attrs({ fill: "none", ...extra })}/>` : "");
const face = (d, fill, cls) => (d ? `<path d="${escape(d)}"${attrs({ fill, class: cls })}/>` : "");

function solidSvg(paths, opts = {}) {
  const { fill, outline, crease, top, shades = [], bevel } = paths;
  const line = { stroke: INK.hi, "stroke-width": WEIGHT, "stroke-linejoin": "round", "stroke-linecap": "round" };
  const body = [
    // opaque paper underlay so engraved gaps occlude whatever is behind
    face(fill, PAPER, "engrave-paper"),
    // each shade: paper base, then one or two overlaid line patterns
    ...shades.flatMap((d, i) => {
      const layers = LAYERS[Math.min(i, LAYERS.length - 1)];
      return [face(d, PAPER, `engrave-base engrave-base-${i}`),
        ...layers.map((id) => face(d, `url(#${id})`, `engrave-shade engrave-shade-${i}`))];
    }),
    face(top, "url(#engrave-top)", "engrave-top"),
    stroke(bevel, { ...line, stroke: INK.lo, "stroke-width": WEIGHT * 0.6, class: "engrave-bevel" }),
    stroke(crease, { ...line, stroke: INK.mid, "stroke-width": WEIGHT * 0.8, class: "engrave-crease" }),
    stroke(outline, { ...line, stroke: opts.lit ? "var(--anatomy-lit,#2a1f10)" : INK.hi, class: "engrave-outline" }),
  ].filter(Boolean).join("");
  return `<g${attrs({ class: `engrave-solid${opts.class ? " " + opts.class : ""}`, opacity: opts.opacity })}>${body}</g>`;
}

function lineSvg(d, opts = {}) {
  return stroke(d, {
    class: "engrave-line", stroke: tone(opts), "stroke-width": opts.width ?? WEIGHT,
    "stroke-dasharray": opts.dash, "stroke-linecap": "round", "stroke-linejoin": "round",
    opacity: opts.opacity,
  });
}

function dotsSvg(points = [], opts = {}) {
  const r = opts.r ?? 1;
  const dots = points.map((p) => {
    const [x, y] = xy(p);
    return `<circle cx="${tenth(x)}" cy="${tenth(y)}" r="${r}"/>`;
  }).join("");
  return `<g${attrs({ class: "engrave-dots", fill: tone(opts, "mid"), opacity: opts.opacity })}>${dots}</g>`;
}

function wireSvg(from, to, opts = {}) {
  const [x1, y1] = xy(from);
  const [x2, y2] = xy(to);
  return lineSvg(`M${tenth(x1)} ${tenth(y1)}L${tenth(x2)} ${tenth(y2)}`, { tone: "mid", dash: "2 1.5", ...opts });
}

const defs = () => [
  ...PRIMARY.map((p) => pattern(p, ANGLE)),
  ...CROSS.map((p) => pattern(p, CROSS_ANGLE)),
  // top face: bare paper, no burin lines
  `<pattern${attrs({ id: "engrave-top", width: 4, height: 4, patternUnits: "userSpaceOnUse" })}><rect width="4" height="4" fill="${PAPER}"/></pattern>`,
].join("");

const css = () => [
  `.style-copper-engraving{background:${PAGE};font-family:'Cormorant Garamond','Georgia',serif}`,
  `.style-copper-engraving .engrave-solid{shape-rendering:geometricPrecision}`,
  `.style-copper-engraving .engrave-line,.style-copper-engraving .engrave-outline{vector-effect:non-scaling-stroke}`,
  `.style-copper-engraving text{fill:var(--anatomy-hi,${INK.hi});letter-spacing:.02em}`,
].join("\n");

const theme = {
  name: "copper-engraving",
  label: "Copper engraving",
  description: "Intaglio-style parallel burin lines in sepia ink on aged cream paper; line density conveys tone.",
  tokens: {
    page: PAGE,
    card: PAPER,
    paper: PAPER,
    // overridden by pattern fills in solidSvg; listed for CSS consumers
    "shade-0": "url(#engrave-0)",
    "shade-1": "url(#engrave-1)",
    "shade-2": "url(#engrave-2)",
    "shade-3": "url(#engrave-3)",
    ...INK,
    lit: INK.hi,
    weight: `${WEIGHT}px`,
  },
  config: {
    angles: [ANGLE, CROSS_ANGLE],
    spacing: PRIMARY.map((p) => p.spacing),
    crossSpacing: CROSS.map((p) => p.spacing),
    lineWeight: WEIGHT,
  },
};

export const renderer = { name: "copper-engraving", solidSvg, lineSvg, dotsSvg, wireSvg, defs, css, theme };
export default renderer;
