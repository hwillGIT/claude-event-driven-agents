// Style renderer interface for the Anatomy isometric kit.
//
// Every renderer consumes the same geometry from extrude() / slabOf() / cylinder()
// and produces SVG markup in its own visual language. The kit's projection, depth
// sorting and audit systems are style-agnostic and work unchanged.
//
// A renderer implements: solidSvg, lineSvg, dotsSvg, wireSvg, defs, css.

/**
 * @typedef {Object} ExtrudePaths
 * @property {string} fill       - Convex hull fill path
 * @property {string} outline    - Visible edge outlines
 * @property {string} crease     - Top-edge creases
 * @property {string} top        - Top face path
 * @property {string[]} shades   - Side faces bucketed by shade index (0 = darkest)
 * @property {string} [bevel]    - Bevel highlight path
 * @property {boolean} [seamless]
 */

/**
 * @typedef {Object} StyleTheme
 * @property {string} name       - Style identifier (kebab-case)
 * @property {string} label      - Human-readable name
 * @property {Object} tokens     - CSS custom property overrides
 * @property {Object} [config]   - Style-specific config (hatch angle, line weight, etc.)
 */

/**
 * @typedef {Object} StyleRenderer
 * @property {string} name
 * @property {function(ExtrudePaths, Object): string} solidSvg
 * @property {function(string, Object): string} lineSvg
 * @property {function(Array, Object): string} dotsSvg
 * @property {function(Array, Array, Object): string} wireSvg
 * @property {function(): string} defs     - SVG <defs> (patterns, filters, gradients)
 * @property {function(): string} css      - Additional CSS rules
 * @property {StyleTheme} theme
 */

const escape = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const attrs = (pairs) => Object.entries(pairs)
  .filter(([, v]) => v !== undefined && v !== false)
  .map(([k, v]) => ` ${k}="${escape(String(v))}"`)
  .join("");

const tenth = (v) => {
  const t = (Math.round(v * 10) / 10).toFixed(1).replace(/\.0$/, "");
  return t === "-0" ? "0" : t;
};

// Re-export the geometry helpers unchanged — renderers use them
export { tenth, attrs, escape };

/**
 * Build CSS from a theme's token overrides.
 * Merges with the base anatomy tokens, only overriding what's specified.
 */
export function themeCSS(theme) {
  if (!theme.tokens || !Object.keys(theme.tokens).length) return "";
  const lines = Object.entries(theme.tokens)
    .map(([k, v]) => `--anatomy-${k}:${v}`)
    .join(";");
  return `.iso.style-${theme.name}{${lines}}`;
}

/**
 * Compose a full style's CSS: theme tokens + renderer-specific rules.
 */
export function styleCSS(renderer) {
  const parts = [];
  if (renderer.theme) parts.push(themeCSS(renderer.theme));
  if (renderer.css) parts.push(renderer.css());
  return parts.join("\n");
}

/**
 * Compose a full style's SVG <defs>: patterns, filters, gradients.
 */
export function styleDefs(renderer) {
  return renderer.defs ? `<defs>${renderer.defs()}</defs>` : "";
}

/**
 * Wrap a figure SVG with a style class for theming.
 */
export function styledFigure(renderer, figureSvgString) {
  const cls = `style-${renderer.name}`;
  return figureSvgString.replace('class="iso-svg', `class="iso-svg ${cls}`);
}

/**
 * Registry of all available styles.
 */
const registry = new Map();

export function registerStyle(renderer) {
  registry.set(renderer.name, renderer);
}

export function getStyle(name) {
  return registry.get(name);
}

export function listStyles() {
  return [...registry.values()].map(r => ({
    name: r.name,
    label: r.theme?.label ?? r.name,
    description: r.theme?.description ?? "",
  }));
}

export { registry };
