// Ocean / Underwater domain vocabulary
// Source: Kövecses "sea/water" domain + nautical and marine illustration tradition
// Highlights: depth, pressure, currents, hidden mass, exploration, ecosystems, layers

import { registerDomain } from './domain-core.mjs';

const domain = {
  name: 'ocean',
  label: 'Ocean & Underwater',
  description: 'An ocean cross-section, reef, or harbour scene where visible surface activity rests on deep, hidden, interdependent systems',
  highlights: 'depth as hidden complexity; currents as flow; pressure as load; ecosystems; layers; cycles of tide',
  hides: 'precision, discrete steps, speed, individual ownership',
  aspects: ['depth', 'pressure', 'currents', 'hidden', 'exploration', 'ecosystem',
            'layers', 'tides', 'isolation', 'monitoring', 'stability', 'flow'],

  scenes: [
    'Cross-section of ocean depth with sunlit, twilight and midnight zones as stacked slabs',
    'Lighthouse on a rocky outcrop with a beam sweeping over waves',
    'Coral reef ecosystem with branching corals, fish and kelp',
    'Diving bell or submarine descending beside a pressure gauge',
    'Tide pool with anemone, starfish, crab and snail',
    'Ship in a bottle on a shelf with rope and cork',
    'Aquarium tank cut away to show filter, plants and fish',
    'Harbour with buoys, breakwater, anchor and moored hull',
  ],

  parts: [
    // --- Water and layers ---
    {
      name: 'water-surface',
      description: 'Water surface disc or sheet — the visible line above hidden depth',
      kit: 'cylinder + slabOf',
      recipe: 'Thin disc (r:60, h:1.5) or slab (w:120, d:80, h:1.5) in a translucent teal tone. Top face gets faint wave-crest arcs (lineSvg). Optional WebGL ripple. Tone: hi',
      tone: 'hi',
    },
    {
      name: 'depth-zone',
      description: 'Stacked slab layer — one band of ocean depth (sunlit, twilight, midnight, abyss)',
      kit: 'slabOf',
      recipe: 'Slabs (w:100, d:70, h:14) stacked vertically, each darker than the one above (hi, mid, lo, faint). Thin gap lines between. Left-edge sideTicks mark depth. FaceText labels each zone',
      tone: 'mid',
      variants: ['sunlit (hi)', 'twilight (mid)', 'midnight (lo)', 'abyss (faint)'],
    },
    {
      name: 'seabed',
      description: 'Sandy floor — the foundation everything rests on',
      kit: 'slabOf',
      recipe: 'Wide slab (w:120, d:80, h:6, r:3) in sand tone. Top face gets stipple texture and a few ripple arcs. Small rocks: low lathe domes (r:3-5, h:2)',
      tone: 'lo',
    },
    {
      name: 'wave-breaker',
      description: 'Breakwater of stacked blocks — absorbs load and protects what is behind',
      kit: 'extrude + slabOf',
      recipe: 'Row of chunky slabs (w:14, d:10, h:8) with bevel 1, staggered in two courses. A foam line of white dots on the sea-facing side. Tone: mid',
      tone: 'mid',
    },

    // --- Life and ecosystem ---
    {
      name: 'coral-branch',
      description: 'Branching coral — one node in an interconnected ecosystem or service mesh',
      kit: 'tube',
      recipe: 'Trunk tube (r:1.4, h:14) with 3-5 child tubes (r:0.8) forking at different heights and angles; ends capped by tiny lathe knobs. Coral tone is the domain accent. Asymmetric, never mirrored',
      tone: 'lit',
      variants: ['fan-coral (flat extruded fan)', 'brain-coral (lathe dome with line grooves)'],
    },
    {
      name: 'kelp-forest',
      description: 'Swaying kelp strands — tall flowing growth that shows current direction',
      kit: 'tube',
      recipe: 'Cluster of 5-7 tubes (r:0.6-0.9, h:24-40) rooted in seabed, each with a gentle S-curve leaning the same way as the current. Small leaf extrudes along each. Sway animation, phase offset per strand',
      tone: 'hi',
    },
    {
      name: 'fish',
      description: 'Small fish — an individual agent, request, or packet moving through the current',
      kit: 'extrude',
      recipe: 'Body: extruded teardrop outline (w:8, d:3, h:2). Tail: small triangle extrude (w:3). Eye: dot on side face. Group 3-6 in a loose school heading the same way. Lit accent when one is the subject',
      tone: 'lit',
      variants: ['angelfish (tall body)', 'eel (tube r:0.8, wavy)', 'shark (large, w:22)'],
    },
    {
      name: 'tide-pool-creature',
      description: 'Starfish, anemone or crab in a pool — small life tied to a cyclical process',
      kit: 'extrude + lathe',
      recipe: 'Starfish: five-armed extruded star (r:4, h:1). Anemone: lathe stub (r:2, h:3) with a ring of thin tubes. Sits in a shallow ring-walled pool slab (r:20, h:3)',
      tone: 'lit',
    },

    // --- Vessels and structures ---
    {
      name: 'diving-bell',
      description: 'Diving bell or submarine — an isolated, pressurised container for exploration',
      kit: 'lathe',
      recipe: 'Bell: lathe profile, rounded dome on a short cylinder (r:12, h:18) with a flared open base. Hatch ring on top, air-hose tube (r:0.7) rising to the surface. Portholes on the side. Tone: mid',
      tone: 'mid',
      variants: ['submarine (long capsule r:8, l:36, with conning tower)'],
    },
    {
      name: 'porthole',
      description: 'Round window — a controlled view into a hidden or sealed system',
      kit: 'lathe + cylinder',
      recipe: 'Outer ring: lathe torus (r:4, tube r:0.7) with four bolt dots. Glass: disc (r:3, h:0.3) in teal with a pale glint arc. Mounted flush on a hull or bell wall',
      tone: 'hi',
    },
    {
      name: 'lighthouse',
      description: 'Lighthouse tower — beacon for monitoring and alerting',
      kit: 'cylinder + lathe',
      recipe: 'Tapered tower: lathe profile (r:7 base to r:5 top, h:50) with two bold stripes. Gallery: ring slab. Lamp room: glass cylinder (r:4, h:8). Dome: lathe cap (r:5, h:5). The lamp is the lit accent; beam is a pale wedge extrude. On a rock base of stacked slabs',
      tone: 'lit',
    },
    {
      name: 'anchor',
      description: 'Ship anchor — stability and grounding to a fixed point',
      kit: 'extrude + tube',
      recipe: 'Extruded cross shape: vertical shank (w:2, h:22), crossbar stock (w:12, h:2) near top, ring at head (tube torus r:2). Curved arms: arc extrude at the bottom ending in two flukes (triangles). Chain: tube links trailing off. Tone: lo',
      tone: 'lo',
    },
    {
      name: 'buoy',
      description: 'Floating buoy on a chain — marks position and shows the water level',
      kit: 'lathe + tube',
      recipe: 'Body: lathe sphere/barrel (r:6, h:12) with two colored bands. Top: small cage and lamp (lathe cone r:2). Chain: thin tube (r:0.4) running down to a sinker block on the seabed',
      tone: 'lit',
    },
    {
      name: 'ship-hull',
      description: 'Ship hull — a vessel carrying cargo across the surface',
      kit: 'lathe + extrude',
      recipe: 'Hull: extruded boat-shaped plan (w:44, d:14, h:10) with a raised prow and bevel 1.5; plank lines along sides. Deck slab, mast tube (r:1, h:30), sail as thin extruded plane. In a bottle: wrap in a lathe glass cylinder with cork stopper',
      tone: 'mid',
    },
    {
      name: 'treasure-chest',
      description: 'Small chest on the seabed — valuable payload hidden at depth',
      kit: 'slabOf + extrude',
      recipe: 'Box (w:12, d:8, h:6) with a lid slab (h:3) cut as a rounded arch. Two metal bands and a lock plate. Lid slightly ajar with a lit sliver of gold. Half-buried in sand',
      tone: 'lit',
    },
    {
      name: 'pressure-gauge',
      description: 'Dial gauge — measures load or pressure rising with depth',
      kit: 'cylinder + radialTicks',
      recipe: 'Brass-ringed cylinder (r:6, h:3). Face: radialTicks over a 270-degree sweep, with the last arc marked red. Needle: thin extruded line. Small pipe stub (tube r:1) below. Needle eases to its value',
      tone: 'hi',
    },
  ],

  materials: {
    palette: 'Deep navy (#0a1628), ocean teal (#1a6a7a), seafoam (#7ac8b8), sand (#d4c4a0), coral (#e06050), pearl white (#f0f0f0)',
    accent: 'Coral for life and the lit subject, pearl white for lamps and foam, seafoam for water highlights',
    texture: 'Wave arcs on the surface, stipple on sand, wet-sheen glints on glass, smooth lathe on vessels',
    note: 'Light fades to dark with depth: each lower layer takes a darker tone. Cool teal and navy dominate; warm coral and sand appear only where life or the subject is',
  },

  antiPatterns: [
    'Flat uniform water (always stratify by depth tone)',
    'Cartoon pirate clichés such as skulls and parrots (keep it a field-guide, scientific look)',
    'Warm tones across the whole scene (coral and sand are accents only)',
    'Perfectly symmetric coral or kelp (add lean and asymmetry)',
    'Crowded fish with random headings (schools move one way, with the current)',
  ],

  defaultStyle: 'blueprint',
};

registerDomain(domain);
export default domain;
