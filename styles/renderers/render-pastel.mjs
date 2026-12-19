// Pastel renderer: soft lavender shading, rounded joins, gentle gradients.
// Friendly, approachable look for onboarding docs, education and non-technical
// audiences (think Notion illustrations, Figma onboarding, Stripe docs).
import { tenth, attrs, escape } from "./style-core.mjs";

const PALETTE = {
  shades: ["#d4c5e8", "#ddd0ee", "#e6daf4", "#efe5f9"],
  top: "#f5f0fc",
  line: "#8b7ba8",
  lit: "#ff8a80",
  weight: 0.8,
};

// Accept either [x, y] or {x, y} points.
const xy = (p) => (Array.isArray(p) ? p : [p.x, p.y]);

const soft = { "stroke-linejoin": "round", "stroke-linecap": "round" };

export const renderer = {
  name: "pastel",

  solidSvg(paths, opts = {}) {
    const { fill, outline, crease, top, shades = [], bevel } = paths;
    const lit = opts.lit === true;
    const out = [];
    // Light lavender/mint base under everything, softly outlined.
    if (fill) out.push(`<path${attrs({ class: "pastel-fill", d: fill, fill: lit ? "url(#pastel-lit)" : "url(#pastel-base)", stroke: "none" })}/>`);
    // Side faces, darkest (index 0) to lightest.
    shades.forEach((d, i) => {
      if (!d) return;
      out.push(`<path${attrs({ class: `pastel-shade pastel-shade-${i}`, d, fill: PALETTE.shades[i] ?? PALETTE.shades[3], stroke: "none" })}/>`);
    });
    if (top) out.push(`<path${attrs({ class: "pastel-top", d: top, fill: lit ? "url(#pastel-lit-top)" : "url(#pastel-top)", stroke: "none" })}/>`);
    if (bevel) out.push(`<path${attrs({ class: "pastel-bevel", d: bevel, fill: "none", stroke: "#ffffff", "stroke-opacity": 0.7, "stroke-width": 0.6, ...soft })}/>`);
    if (crease) out.push(`<path${attrs({ class: "pastel-crease", d: crease, fill: "none", stroke: PALETTE.line, "stroke-opacity": 0.55, "stroke-width": PALETTE.weight * 0.75, ...soft })}/>`);
    if (outline) out.push(`<path${attrs({ class: "pastel-outline", d: outline, fill: "none", stroke: lit ? PALETTE.lit : PALETTE.line, "stroke-width": PALETTE.weight, ...soft })}/>`);
    const body = out.join("");
    return lit ? `<g class="pastel-solid pastel-lit" filter="url(#pastel-glow)">${body}</g>` : `<g class="pastel-solid">${body}</g>`;
  },

  lineSvg(d, opts = {}) {
    return `<path${attrs({
      class: opts.cls ?? "pastel-line",
      d,
      fill: "none",
      stroke: opts.lit ? PALETTE.lit : opts.color ?? PALETTE.line,
      "stroke-width": opts.weight ?? PALETTE.weight,
      "stroke-dasharray": opts.dash,
      "stroke-opacity": opts.opacity,
      ...soft,
    })}/>`;
  },

  dotsSvg(points, opts = {}) {
    const r = opts.r ?? 1.4;
    const color = opts.lit ? PALETTE.lit : opts.color ?? "#5a4a7a";
    const dots = points.map((p) => {
      const [x, y] = xy(p);
      return `<circle${attrs({ cx: tenth(x), cy: tenth(y), r })}/>`;
    }).join("");
    return `<g${attrs({ class: opts.cls ?? "pastel-dots", fill: color, "fill-opacity": opts.opacity ?? 0.85 })}>${dots}</g>`;
  },

  wireSvg(from, to, opts = {}) {
    const [x1, y1] = xy(from);
    const [x2, y2] = xy(to);
    return renderer.lineSvg(`M${tenth(x1)} ${tenth(y1)}L${tenth(x2)} ${tenth(y2)}`, {
      cls: opts.cls ?? "pastel-wire",
      color: opts.color ?? "#b5a8cc",
      weight: opts.weight ?? 1,
      dash: opts.dash ?? "1.5 3",
      lit: opts.lit,
      opacity: opts.opacity,
    });
  },

  defs() {
    const stop = (o, c) => `<stop offset="${o}" stop-color="${c}"/>`;
    const grad = (id, a, b) => `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1">${stop(0, a)}${stop(1, b)}</linearGradient>`;
    return [
      grad("pastel-base", "#f3effb", "#e9f6f0"),      // lavender to mint
      grad("pastel-top", "#faf7ff", PALETTE.top),
      grad("pastel-lit", "#ffe3df", "#ffd0cb"),
      grad("pastel-lit-top", "#fff0ee", "#ffdcd8"),
      `<filter id="pastel-glow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="1" stdDeviation="1.6" flood-color="${PALETTE.lit}" flood-opacity="0.35"/></filter>`,
    ].join("");
  },

  css() {
    return [
      ".iso.style-pastel{font-family:'Inter','Nunito','Segoe UI',system-ui,sans-serif}",
      ".style-pastel .pastel-solid{shape-rendering:geometricPrecision}",
      ".style-pastel .pastel-lit .pastel-outline{stroke-width:1}",
      ".style-pastel text{fill:var(--anatomy-hi,#5a4a7a);letter-spacing:.01em}",
    ].join("\n");
  },

  theme: {
    name: "pastel",
    label: "Pastel",
    description: "Soft lavender shading and rounded lines for friendly, approachable figures.",
    tokens: {
      page: "#f8f5ff",
      card: "#fdfcff",
      paper: "#fdfcff",
      hi: "#5a4a7a",
      mid: "#8b7ba8",
      lo: "#b5a8cc",
      faint: "#d8d0e8",
      lit: "#ff8a80",
      weight: "0.8px",
      dot: "#5a4a7a",
      red: "#ff6b8a",
      green: "#5ac8a0",
      blue: "#6b8aff",
    },
    config: { shades: PALETTE.shades, top: PALETTE.top, line: PALETTE.line, joins: "round" },
  },
};

export default renderer;
