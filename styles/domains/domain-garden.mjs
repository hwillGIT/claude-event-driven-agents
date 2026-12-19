// Garden / Botanical domain vocabulary
// Source: Kövecses "plants" domain + botanical illustration tradition
// Highlights: growth, cultivation, seasons, patience, nurturing

import { registerDomain } from './domain-core.mjs';

const domain = {
  name: 'garden',
  label: 'Garden & Botanical',
  description: 'A greenhouse bench, potting station, or garden plot where things grow, are tended, and bear fruit',
  highlights: 'growth as development; cultivation; patience; seasons and cycles; nurturing',
  hides: 'speed, competition, precision measurement',
  aspects: ['growth', 'development', 'progress', 'cultivation', 'nurturing', 'organic',
            'lifecycle', 'seasons', 'patience', 'ecosystem', 'branching', 'roots'],

  scenes: [
    'Greenhouse bench with seed trays, pots and grow lamps',
    'Potting station with terracotta pots, soil, tools and labels',
    'Herb garden window box with named plants',
    'Bonsai on a turntable with pruning tools',
    'Orchard row with espalier frame and irrigation line',
    'Compost bin cross-section showing layers',
    'Propagation station with cuttings in water bottles',
    'Raised bed with drip irrigation and trellis',
  ],

  parts: [
    // --- Ground and structure ---
    {
      name: 'potting-bench',
      description: 'Wooden slatted bench top on legs — the base of the scene',
      kit: 'extrude + slabOf',
      recipe: 'Slatted top: 5-6 narrow slabs (w:80, d:4, gap:1.5) on two cross rails. Legs: 4 cylinders (r:2, h:40). Shelf below: one wider slab. Tone: mid (weathered wood)',
      tone: 'mid',
    },
    {
      name: 'terracotta-pot',
      description: 'Clay pot — a container for growing things; represents a bounded environment',
      kit: 'lathe',
      recipe: 'Profile: flared rim (r:12 at top) tapering to base (r:8), with a lip ring at the top edge. Height: 14-18 units. Drainage hole: small circle on bottom. Tone: warm mid (terracotta is the domain accent)',
      tone: 'mid',
      variants: ['small-pot (r:6, h:8)', 'tall-pot (r:10, h:22)', 'wide-bowl (r:16, h:8)'],
    },
    {
      name: 'seed-tray',
      description: 'Divided tray with cells — represents a batch of parallel things in early stage',
      kit: 'extrude',
      recipe: 'Shallow slab (h:3) divided into 3x4 or 4x6 cells by thin internal walls (h:2.5). Each cell is a small square plan. Tone: lo (dark plastic)',
      tone: 'lo',
    },
    {
      name: 'soil',
      description: 'Soil fill in a pot or bed — the medium things grow in',
      kit: 'cylinder or lathe',
      recipe: 'A disc or shallow cylinder that sits inside a pot, slightly below the rim (inset 1-2 units). Top face gets a subtle stipple texture (scattered dots, tone faint). Tone: lo (dark earth)',
      tone: 'lo',
    },
    {
      name: 'plant-stem',
      description: 'A growing stem — represents a process or thread that develops over time',
      kit: 'tube',
      recipe: 'tube with r:0.8-1.5, routed from soil level upward with gentle curves. Green tone. Multiple stems per pot for a bush; one tall stem for a sapling',
      tone: 'hi',
    },
    {
      name: 'leaf',
      description: 'A single leaf — represents a feature, output, or result',
      kit: 'extrude',
      recipe: 'Extruded elliptical outline (8x5 units, h:0.3), attached to stem via a tiny tube segment (petiole). Flat, tone hi (green). Cluster 3-5 per stem at different heights',
      tone: 'hi',
    },
    {
      name: 'flower-bud',
      description: 'An unopened bud — represents something not yet ready',
      kit: 'lathe',
      recipe: 'Small ovoid (r:2, h:4) on top of a stem. Closed shape. Tone: accent color',
      tone: 'lit',
    },
    {
      name: 'fruit',
      description: 'A ripe fruit — represents a completed deliverable or mature output',
      kit: 'lathe',
      recipe: 'Sphere or ovoid (r:3-5) on a short stem. This is the lit accent: the thing the reader watches',
      tone: 'lit',
    },

    // --- Tools and infrastructure ---
    {
      name: 'watering-can',
      description: 'Watering can — represents a resource being applied (funding, attention, data)',
      kit: 'lathe + tube',
      recipe: 'Body: lathe profile (truncated cone, r:8 base to r:6 top, h:14). Spout: tube from body curving upward to a rose (small disc with dots). Handle: tube arc from rim to body',
      tone: 'mid',
    },
    {
      name: 'plant-label',
      description: 'Stick-in label — represents a name or identifier',
      kit: 'extrude',
      recipe: 'Thin slab (w:8, h:0.3, d:4) on a thin stick (tube r:0.4, h:12). The label face gets faceText with the name. Stuck into soil at an angle',
      tone: 'lo',
    },
    {
      name: 'trellis',
      description: 'Lattice support frame — represents structure or framework that guides growth',
      kit: 'tube',
      recipe: 'Grid of tubes: 2 vertical (h:40) + 3-4 horizontal cross-pieces. Spaced 10 units apart. Plants climb it via small tie points',
      tone: 'lo',
    },
    {
      name: 'drip-irrigation',
      description: 'Water line with drippers — represents a distribution system or pipeline',
      kit: 'tube',
      recipe: 'Main tube (r:1) running along the bench, with branch tubes (r:0.6) dropping to each pot. Dripper nozzle: tiny cylinder at each end. Flow animation on the tube',
      tone: 'mid',
    },
    {
      name: 'grow-lamp',
      description: 'Overhead light — represents energy, attention, or compute being applied',
      kit: 'lathe + cylinder',
      recipe: 'Reflector: lathe bell shape (r:12 bottom, r:4 top, h:8) inverted. Hanging from a tube arm clamped to bench edge. The lit accent if the subject is the energy source',
      tone: 'hi',
    },
    {
      name: 'thermometer',
      description: 'Soil or air thermometer — represents monitoring or measurement',
      kit: 'cylinder + extrude',
      recipe: 'Thin cylinder (r:0.6, h:16) with a bulb at bottom (lathe sphere r:1.5). Scale markings as side ticks. Stuck into soil',
      tone: 'mid',
    },
    {
      name: 'garden-fork',
      description: 'Small hand fork — represents a tool or intervention',
      kit: 'extrude + tube',
      recipe: 'Handle: short tube (r:1, h:8). Head: 3 thin extruded tines (w:0.6 each, h:4). Leaning against the bench',
      tone: 'lo',
    },
    {
      name: 'root-system',
      description: 'Visible roots below soil line — represents hidden dependencies or infrastructure',
      kit: 'tube',
      recipe: 'Branching tubes (r:0.4-0.8) below soil level, visible through a glass pot or cross-section. Routes diverge from stem base downward and outward',
      tone: 'lo',
    },
  ],

  materials: {
    palette: 'Earthy warm: terracotta (#c4714a), sage green (#7a9e6e), soil brown (#4a3828), weathered wood (#8a7a60), cream label (#f0e8d8)',
    accent: 'Terracotta for pots, bright green for new growth, warm yellow for ripe fruit',
    texture: 'Wood grain on bench (faint parallel lines), stipple on soil, smooth on clay',
    note: 'Everything is slightly warm and matte. No chrome, no polished metal. The only shine is water droplets',
  },

  antiPatterns: [
    'Chrome or polished metal (use terracotta, wood, copper instead)',
    'Perfectly geometric plants (add slight asymmetry to stems and leaves)',
    'Industrial rail systems (use wooden slats and trellis instead)',
    'Dial gauges (use a simple thermometer or water level instead)',
    'Sterile lab aesthetic (this is a working garden, slightly messy)',
  ],

  defaultStyle: 'pastel',
};

registerDomain(domain);
export default domain;
