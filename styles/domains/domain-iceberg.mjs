// Iceberg / Depth domain vocabulary
// Source: Archetypal pattern (visible tip vs hidden mass) + geological cross-section and dig-site conventions
// Highlights: visible vs hidden, surface vs depth, what supports what you see, complexity beneath simplicity

import { registerDomain } from './domain-core.mjs';

const domain = {
  name: 'iceberg',
  label: 'Iceberg & Depth',
  description: 'A cross-section of ice, water and strata where a small visible surface rests on a far larger hidden base',
  highlights: 'visible vs hidden; surface vs depth; what supports what you see; complexity beneath simplicity',
  hides: 'bright detail at the surface, decoration, individual small events',
  aspects: ['depth', 'hidden', 'visible', 'surface', 'foundation', 'infrastructure', 'layers',
            'iceberg', 'submerged', 'beneath', 'strata', 'abstraction', 'boundary', 'iceberg-model'],

  scenes: [
    'Classic iceberg cross-section: small tip above a waterline, large body below, ocean floor at the base',
    'Archaeological dig with stacked soil layers, a trench wall, and a buried object exposed in one layer',
    'Geological strata cross-section with tilted rock layers, a fault line and labelled depth ticks',
    'Building cutaway with visible floors above ground and a deep foundation and pilings below',
  ],

  parts: [
    // --- Surface and boundary ---
    {
      name: 'iceberg-tip',
      description: 'Visible peak above the waterline — represents the UI, public API, or what users see',
      kit: 'extrude',
      recipe: 'Irregular polygon outline (5-7 vertices, jagged top, flat-ish base) extruded h:22 above the water plane. Add one small facet slab on the sunlit side. Tone: lit (ice white catches the light)',
      tone: 'lit',
    },
    {
      name: 'water-surface',
      description: 'Flat water slab at the waterline — the boundary between public and private',
      kit: 'slabOf',
      recipe: 'Wide flat slab (w:120, d:90, h:2) spanning the section. Slight transparency so the body below reads through. Gentle ripple lines as thin tubes (r:0.3) on the top face. Tone: mid (water surface blue)',
      tone: 'mid',
    },
    {
      name: 'water-line-marker',
      description: 'Line drawn across the section at the waterline — labels the public/private boundary',
      kit: 'tube',
      recipe: 'Single thin tube (r:0.4) running the full width at water surface height, with small tick posts (r:0.3, h:6) every 20 units. Tone: hi (bright, reads as an annotation)',
      tone: 'hi',
    },
    {
      name: 'frost-cap',
      description: 'Light frost rim on the tip — represents the thin layer of polish or presentation on the surface',
      kit: 'extrude',
      recipe: 'Thin extruded slab (h:1) following the top edge of the iceberg-tip, inset 1 unit. Tone: lit, sparse (frost is a highlight, not a full coat)',
      tone: 'lit',
    },

    // --- Hidden mass and depth ---
    {
      name: 'iceberg-body',
      description: 'Large submerged mass below the waterline — represents backend, infrastructure, and hidden complexity',
      kit: 'extrude + lathe',
      recipe: 'Wider irregular polygon (9-12 vertices, base width ~3x the tip) extruded h:60 below the water plane, tapering to a rounded base. Tone: mid (ice seen through deep water, slightly cool)',
      tone: 'mid',
    },
    {
      name: 'depth-marker',
      description: 'Side tick on a depth gauge — represents measured distance below the surface',
      kit: 'extrude',
      recipe: 'Small slab ticks (w:6, h:0.6, d:0.6) on a vertical post at the section edge, spaced every 10 units below the waterline. Every fifth tick is longer (w:10). Tone: lo',
      tone: 'lo',
    },
    {
      name: 'layer-label',
      description: 'Text label on a layer face — names a depth level such as "API", "Services", "Storage"',
      kit: 'extrude + faceText',
      recipe: 'Thin slab (w:14, h:0.4, d:5) with faceText carrying the layer name. Mounted flush on the section wall beside its layer, with a short leader tube to the layer. Tone: hi',
      tone: 'hi',
    },
    {
      name: 'ocean-floor',
      description: 'Foundational base at the bottom of the section — represents core infrastructure everything rests on',
      kit: 'slabOf',
      recipe: 'Broad dark slab (w:130, d:100, h:5) closing the bottom of the section. Irregular top edge via two low extruded bumps. Tone: lo (deep ocean)',
      tone: 'lo',
    },

    // --- Sediment and strata ---
    {
      name: 'sediment-layer',
      description: 'Stacked strata slab — represents a deeper abstraction or more fundamental system',
      kit: 'slabOf',
      recipe: 'Stack of 4-6 slabs (w:110, d:80, h:8 each, no gap) from light to dark going downward. Each slab has a slight tilt or wavy top edge. Tones step from warm mid (#8a7a60) to deep (#3a2a1a)',
      tone: 'mid',
      variants: ['shallow (3 layers, light tones)', 'deep (6 layers, dark tones)'],
    },
    {
      name: 'buried-object',
      description: 'Small shape embedded in a layer — represents a hidden artifact or forgotten dependency',
      kit: 'lathe',
      recipe: 'Small irregular lathe form (r:4, h:6) sitting inside a sediment slab with its top half flush with the layer face. Tone: lit (a found object worth noticing)',
      tone: 'lit',
    },
    {
      name: 'drill-core-sample',
      description: 'Thin cylinder pulled from the strata — shows every layer in one slice of the section',
      kit: 'cylinder + extrude',
      recipe: 'Hollow-looking cylinder (r:4, h:50) standing vertically at the section front, sliced into stacked discs matching the sediment-layer tones. Thin cap disc at the top. Tone: mid',
      tone: 'mid',
    },
    {
      name: 'magnifying-glass',
      description: 'Lens over one layer — represents inspection, drilling into a single level of detail',
      kit: 'lathe + tube',
      recipe: 'Lens: thin lathe disc (r:7, h:1) with a ring rim (tube r:0.6). Handle: short tube (r:0.8, h:12) angled 45 degrees from the rim. Hovers over a sediment-layer face. Tone: hi on rim, lo on handle',
      tone: 'hi',
    },
  ],

  materials: {
    palette: 'Ice white (#e8f0f8), ocean deep (#0a2040), water surface (#3080b0), sediment layers (#8a7a60 to #3a2a1a gradient), frost (#c8dce8)',
    accent: 'Ice white for the visible tip, a single warm tone for the buried object, bright hi for layer labels',
    texture: 'Faceted planes on the ice (flat shading per facet), faint horizontal banding on strata, subtle ripple lines on water',
    note: 'Cold and quiet. Light falls on the tip; everything below fades toward ocean deep. Keep the water slab translucent so depth stays legible',
  },

  antiPatterns: [
    'Fully opaque water (the hidden mass must stay visible through it)',
    'Bright saturated colors below the waterline (depth should darken, not glow)',
    'Smooth organic blobs on the iceberg (use faceted, angular planes)',
    'Labels floating without leaders (every layer label connects to its layer)',
    'Equal visual weight at tip and base (the base should dominate by mass, the tip by attention)',
  ],

  defaultStyle: 'blueprint',
};

registerDomain(domain);
export default domain;
