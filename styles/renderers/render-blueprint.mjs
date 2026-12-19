import { tenth, attrs, escape } from './style-core.mjs';

// Blueprint renderer: white lines on deep blue, with dimension annotations.
// Mimics cyanotype architectural and engineering drawings.

const BLUE = {
  deep:   '#0a1628',
  dark:   '#0e1e38',
  mid:    '#142848',
  light:  '#1a3258',
  pale:   '#203c68',
  bright: '#2a5088',
  line:   '#7ab8f0',
  dim:    '#4a7aaa',
  faint:  '#2a5a80',
  accent: '#ffffff',
};

export const renderer = {
  name: 'blueprint',

  theme: {
    name: 'blueprint',
    label: 'Blueprint',
    description: 'Cyanotype engineering drawing: white lines on deep blue with dimension annotations',
    tokens: {
      'page':      BLUE.deep,
      'card':      BLUE.dark,
      'paper':     BLUE.dark,
      'face':      BLUE.mid,
      'top':       BLUE.pale,
      'shade-0':   BLUE.deep,
      'shade-1':   BLUE.dark,
      'shade-2':   BLUE.mid,
      'shade-3':   BLUE.light,
      'lit-top':   BLUE.bright,
      'lit-shade': BLUE.pale,
      'hi':        BLUE.line,
      'mid':       BLUE.dim,
      'lo':        BLUE.faint,
      'faint':     '#1a3a5a',
      'lit':       BLUE.accent,
      'halo':      '#061020',
      'halo-opacity': '.6',
      'dot':       BLUE.line,
      'weight':    '0.5px',
      'red':       '#ff6b6b',
      'green':     '#6be0a0',
      'blue':      '#6bb8ff',
    },
    config: {
      gridSpacing: 20,
      gridOpacity: 0.08,
      dimensionWeight: 0.4,
    },
  },

  solidSvg(paths, opts = {}) {
    const tone = opts.tone ?? 'hi';
    const lit = opts.lit ?? false;
    const parts = [];

    // Fill: very dark blue base
    parts.push(`<path class="iso-fill" d="${paths.fill}"/>`);

    // Shade faces: subtle blue tone steps (barely visible, like faded cyanotype)
    paths.shades.forEach((d, shade) => {
      if (d) parts.push(`<path class="iso-shade" data-shade="${shade}" d="${d}"/>`);
    });

    // Top face
    parts.push(`<path class="iso-top" d="${paths.top}"/>`);

    // Crease lines
    if (paths.crease) {
      parts.push(`<path class="iso-line iso-crease" data-tone="faint" d="${paths.crease}"/>`);
    }

    // Bevel highlight
    if (paths.bevel) {
      parts.push(`<path class="iso-line iso-bevel" data-tone="lo" d="${paths.bevel}"/>`);
    }

    // Inner content
    if (opts.inner) parts.push(opts.inner);

    // Outline: the defining feature — crisp white-blue lines
    parts.push(`<path class="iso-line iso-edge" data-tone="${tone}" d="${paths.outline}"/>`);

    const litAttr = lit ? ' data-lit=""' : '';
    return `<g class="iso-solid"${litAttr}>${parts.join('')}</g>`;
  },

  lineSvg(d, opts = {}) {
    if (!d) return '';
    const tone = opts.tone ?? 'lo';
    const extra = [];
    if (opts.dotted) extra.push(' data-dotted=""');
    if (opts.dashed) extra.push(' data-dashed=""');
    if (opts.flow) extra.push(' data-flow=""');
    if (opts.free) extra.push(` data-free="${opts.free === true ? '' : opts.free}"`);
    return `<path class="iso-line" data-tone="${tone}"${extra.join('')} d="${d}"/>`;
  },

  dotsSvg(points, opts = {}) {
    const size = opts.size ?? 0.5;
    const tone = opts.tone ?? 'mid';
    const dots = points
      .map(p => {
        const [x, y] = Array.isArray(p) ? p : [p.x, p.y];
        return `<circle cx="${tenth(x)}" cy="${tenth(y)}" r="${size}"/>`;
      })
      .join('');
    return `<g class="iso-dots" data-tone="${tone}">${dots}</g>`;
  },

  wireSvg(from, to, opts = {}) {
    const via = opts.via ?? [];
    const tone = opts.tone ?? 'lo';
    const f = Array.isArray(from) ? from : [from.x, from.y];
    const t = Array.isArray(to) ? to : [to.x, to.y];
    const all = [f, ...via.map(p => Array.isArray(p) ? p : [p.x, p.y]), t];
    const d = all.map(([x, y], i) => `${i ? 'L' : 'M'}${tenth(x)} ${tenth(y)}`).join('');
    const ends = opts.ends ?? 'both';
    const size = opts.size ?? 1.2;
    const end = ([x, y]) => `<circle class="iso-wire-end" cx="${tenth(x)}" cy="${tenth(y)}" r="${size}"/>`;
    return `<g class="iso-wire" data-tone="${tone}">${this.lineSvg(d, { tone, dashed: opts.dashed })}${ends === 'both' || ends === 'from' ? end(f) : ''}${ends === 'both' || ends === 'to' ? end(t) : ''}</g>`;
  },

  defs() {
    const spacing = this.theme.config.gridSpacing;
    const opacity = this.theme.config.gridOpacity;
    // Blueprint grid pattern
    return `
      <pattern id="bp-grid" width="${spacing}" height="${spacing}" patternUnits="userSpaceOnUse">
        <path d="M ${spacing} 0 L 0 0 0 ${spacing}" fill="none" stroke="${BLUE.line}" stroke-width="0.3" opacity="${opacity}"/>
      </pattern>
      <filter id="bp-glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur in="SourceGraphic" stdDeviation="0.8" result="blur"/>
        <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>`;
  },

  css() {
    return `
.style-blueprint .iso-plate { background: ${BLUE.dark}; box-shadow: 0 0 0 1px ${BLUE.faint}; }
.style-blueprint .iso-plate::before {
  content: '';
  position: absolute;
  inset: 0;
  background: url(#bp-grid);
  pointer-events: none;
  opacity: 0.5;
}
.style-blueprint .iso-edge { filter: url(#bp-glow); }
.style-blueprint .iso-plate-corner { color: ${BLUE.dim}; }
.style-blueprint .iso-plate-corner[data-corner="fig"],
.style-blueprint .iso-plate-corner[data-corner="readout"] { color: ${BLUE.line}; }
.style-blueprint .iso-legend { color: ${BLUE.dim}; }
.style-blueprint .iso-swatch path { stroke: ${BLUE.line}; }
`;
  },
};

export default renderer;
