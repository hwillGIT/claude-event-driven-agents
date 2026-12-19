// Wireframe renderer — architectural line drawing for the Anatomy isometric kit.
//
// Edges only, no fills. Depth is carried by stroke opacity: nearer lines are
// more opaque, farther lines fade. The figure floats on white paper.

import { tenth, attrs, escape } from "./style-core.mjs";

const WEIGHT = 0.6;
const TONE_OPACITY = { hi: 1.0, mid: 0.6, lo: 0.35, faint: 0.15 };
const TONE_VAR = { hi: "--anatomy-hi", mid: "--anatomy-mid", lo: "--anatomy-lo", faint: "--anatomy-faint" };
const TONE_FALLBACK = { hi: "#1a1a1a", mid: "#555", lo: "#999", faint: "#ccc" };
const CREASE_OPACITY = 0.5;

const toneOf = (tone) => (tone in TONE_OPACITY ? tone : "hi");
const strokeOf = (tone, lit) => lit
  ? "var(--anatomy-lit,#0066cc)"
  : `var(${TONE_VAR[tone]},${TONE_FALLBACK[tone]})`;

// Depth in [0,1] (1 = nearest). Missing depth means full strength.
const depthFactor = (depth) => {
  if (typeof depth !== "number" || Number.isNaN(depth)) return 1;
  return 0.35 + 0.65 * Math.min(1, Math.max(0, depth));
};

const opacityAttr = (o) => (o >= 1 ? undefined : Math.round(o * 100) / 100);

const pt = (p) => (Array.isArray(p) ? { x: p[0], y: p[1] } : p);

const strokeAttrs = (stroke, weight, opacity, extra = {}) => attrs({
  fill: "none",
  stroke,
  "stroke-width": weight,
  "stroke-opacity": opacityAttr(opacity),
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
  ...extra,
});

export const renderer = {
  name: "wireframe",

  // Outline at full opacity, creases at half. No fill, shade or top faces.
  solidSvg(paths, opts = {}) {
    const { lit = false, depth, weight = WEIGHT } = opts;
    const k = depthFactor(depth);
    const stroke = strokeOf("hi", lit);
    const out = [];
    if (paths.crease) out.push(`<path d="${escape(paths.crease)}"${strokeAttrs(stroke, weight, CREASE_OPACITY * k)}/>`);
    if (paths.outline) out.push(`<path d="${escape(paths.outline)}"${strokeAttrs(stroke, weight, 1 * k)}/>`);
    return out.join("");
  },

  lineSvg(d, opts = {}) {
    const { tone = "mid", lit = false, depth, weight = WEIGHT, dash } = opts;
    const t = toneOf(tone);
    const o = TONE_OPACITY[t] * depthFactor(depth);
    return `<path d="${escape(d)}"${strokeAttrs(strokeOf(t, lit), weight, o, { "stroke-dasharray": dash })}/>`;
  },

  // Small open circles: stroke only, no fill.
  dotsSvg(points, opts = {}) {
    const { tone = "mid", lit = false, depth, weight = WEIGHT, r = 1.6 } = opts;
    const t = toneOf(tone);
    const o = TONE_OPACITY[t] * depthFactor(depth);
    return points.map((p) => {
      const { x, y } = pt(p);
      return `<circle cx="${tenth(x)}" cy="${tenth(y)}" r="${r}"${strokeAttrs(strokeOf(t, lit), weight, o)}/>`;
    }).join("");
  },

  wireSvg(from, to, opts = {}) {
    const a = pt(from);
    const b = pt(to);
    const d = `M${tenth(a.x)} ${tenth(a.y)}L${tenth(b.x)} ${tenth(b.y)}`;
    return renderer.lineSvg(d, { tone: "lo", ...opts });
  },

  // Nothing to define: no patterns, gradients or filters.
  defs: () => "",

  css: () => [
    ".iso.style-wireframe{background:var(--anatomy-page,#fff)}",
    ".iso.style-wireframe path,.iso.style-wireframe circle{fill:none;vector-effect:non-scaling-stroke}",
    ".iso.style-wireframe .halo{display:none}",
  ].join("\n"),

  theme: {
    name: "wireframe",
    label: "Wireframe",
    description: "Architectural line drawing: edges only, depth through line opacity.",
    tokens: {
      page: "#ffffff",
      card: "#ffffff",
      paper: "#ffffff",
      "shade-0": "transparent",
      "shade-1": "transparent",
      "shade-2": "transparent",
      "shade-3": "transparent",
      top: "transparent",
      hi: "#1a1a1a",
      mid: "#555",
      lo: "#999",
      faint: "#ccc",
      lit: "#0066cc",
      weight: "0.6px",
      halo: "transparent",
      "halo-opacity": "0",
    },
    config: { weight: WEIGHT, toneOpacity: TONE_OPACITY, creaseOpacity: CREASE_OPACITY, dotRadius: 1.6 },
  },
};

export default renderer;
