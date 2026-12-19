// City / Urban domain vocabulary
// Source: Kövecses "buildings/machines" domain + urban planning and infrastructure diagrams
// Highlights: infrastructure, networks, flow, zoning, scale, interconnection, services

import { registerDomain } from './domain-core.mjs';

const domain = {
  name: 'city',
  label: 'City & Urban Infrastructure',
  description: 'A city block, intersection, or transit cross-section where services connect, traffic flows, and districts are zoned',
  highlights: 'infrastructure as shared foundation; flow and throughput; zoning and boundaries; interconnection; services at scale',
  hides: 'individual craft, organic growth, intimacy',
  aspects: ['infrastructure', 'network', 'flow', 'zoning', 'scale', 'interconnection',
            'services', 'throughput', 'routing', 'dependencies', 'load', 'construction'],

  // Metaphor map: roads=pipelines, buildings=services, traffic=load, bridges=APIs,
  // power grid=dependencies, zones=bounded contexts, construction=deployment, transit=queues
  scenes: [
    'City block with mixed-height buildings, roads and street furniture',
    'Construction site with crane, scaffolding and a half-built tower',
    'Subway station cross-section with platform, tracks and stairs',
    'Street intersection with traffic signals and crosswalks',
    'Rooftop garden on a building with planters and a parapet',
    'Neighborhood with a park, paths, benches and trees',
    'Water tower on a building with a service ladder',
  ],

  parts: [
    // --- Buildings and structure ---
    {
      name: 'building',
      description: 'Extruded building mass — a service, component, or module',
      kit: 'extrude',
      recipe: 'Rectangular plan (w:30-50, d:30-50) extruded to heights: low (h:30), mid (h:60), tall (h:110). Cap with a thin roof slab inset 1 unit. Vary heights across the block for rhythm. Tone: mid (concrete or brick); the subject building is lit',
      tone: 'mid',
      variants: ['low-rise (h:30)', 'mid-rise (h:60)', 'tower (h:110)', 'setback tower (two stacked plans)'],
    },
    {
      name: 'window-grid',
      description: 'Grid of window dots on a building face — represents instances or capacity',
      kit: 'faceText or dots',
      recipe: 'Regular grid of small rects (3x4 units) on each visible face, 8-10 units apart. Glass tone, a few lit at random to suggest activity. Skip the ground row for a door',
      tone: 'hi',
    },
    {
      name: 'road-segment',
      description: 'Flat road slab — a data pipeline or connection between services',
      kit: 'extrude + slabOf',
      recipe: 'Long thin slab (w:20, h:1.5) in asphalt. Centre line: dashed thin slabs (w:1, d:4, gap:4) in signal yellow. Curb: slightly raised slab each side. Flow animation along the centre line',
      tone: 'lo',
    },
    {
      name: 'crosswalk',
      description: 'Zebra stripes across a road — a controlled crossing between zones',
      kit: 'extrude',
      recipe: '6-8 thin slabs (w:2, d:14, h:0.2) spaced 3 units apart across the road width. Tone: hi (painted white) on the asphalt',
      tone: 'hi',
    },
    {
      name: 'manhole-cover',
      description: 'Flat round cover in the road — an access point into hidden infrastructure',
      kit: 'cylinder',
      recipe: 'Disc (r:3, h:0.3) flush with the road. Cross-hatch or ring grooves as faint lines. Tone: lo (cast iron)',
      tone: 'lo',
    },
    {
      name: 'bridge',
      description: 'Arched span with deck — an integration, API, or connector between regions',
      kit: 'tube + slabOf',
      recipe: 'Deck: long slab (w:16, h:2) between two banks. Arch: tube (r:1.5) rising in a half-ellipse under or over the deck. Hangers: 5-6 thin tubes (r:0.4) joining arch to deck. Tone: mid (steel)',
      tone: 'mid',
    },
    {
      name: 'crane',
      description: 'Tower crane — work in progress, a deployment underway',
      kit: 'tube',
      recipe: 'Mast: lattice of 4 vertical tubes (r:0.8, h:100) with diagonal braces. Jib: horizontal lattice (len:70) with counter-jib (len:25). Hook: thin tube dropping with a small box load. Cab: small box below the jib. Tone: hi (signal yellow)',
      tone: 'hi',
    },

    // --- Street furniture ---
    {
      name: 'traffic-light',
      description: 'Signal on a pole — flow control, gating, rate limiting',
      kit: 'cylinder + extrude',
      recipe: 'Pole: cylinder (r:1, h:30). Head: small box (w:4, d:4, h:10) at the top with three dots (red, yellow, green). One dot is lit; the others faint. Tone: lo (pole), signal yellow accent',
      tone: 'lo',
    },
    {
      name: 'street-lamp',
      description: 'Lamp post — a visible service point that lights the path',
      kit: 'tube + lathe',
      recipe: 'Pole: tube (r:0.8, h:28) with a curved arm at the top. Shade: lathe bell (r:4 bottom, r:1.5 top, h:4) hanging from the arm. Glow: faint disc below the shade',
      tone: 'mid',
    },
    {
      name: 'bus-stop',
      description: 'Small shelter — a queue stop where messages wait to be routed',
      kit: 'extrude',
      recipe: 'Roof: thin slab (w:20, d:8, h:1) on 4 posts (tubes r:0.6, h:12). Back panel: glass-tone slab. Bench inside: small slab on legs. Sign pole beside it with a small disc',
      tone: 'mid',
    },
    {
      name: 'park-bench',
      description: 'Small bench — a rest point or idle consumer',
      kit: 'extrude',
      recipe: 'Seat: slab (w:12, d:4, h:1) on 2 end legs (w:1, h:4). Backrest: thinner slab tilted slightly. Tone: mid (wood and steel)',
      tone: 'mid',
    },
    {
      name: 'tree',
      description: 'Street or park tree — a soft element marking a zone or a healthy region',
      kit: 'lathe + extrude',
      recipe: 'Trunk: lathe (r:1.5 base to r:1, h:12). Crown: extruded blobby plan (r:8, h:10) with an offset second layer for volume. Tone: hi (park green). Vary crown sizes slightly',
      tone: 'hi',
    },
    {
      name: 'fire-hydrant',
      description: 'Hydrant — an emergency access point, a standby capacity',
      kit: 'lathe',
      recipe: 'Body: lathe profile (r:2, h:8) with a dome cap and two small side nozzles (cylinders r:0.8). Base flange ring. Tone: lit (accent red or yellow)',
      tone: 'lit',
    },
    {
      name: 'mailbox',
      description: 'Street mailbox — an inbox, a drop point for messages',
      kit: 'extrude',
      recipe: 'Small box (w:5, d:4, h:8) with a rounded top (half-cylinder) and a thin slot on the front. Post: short tube (r:0.6, h:4). Tone: mid',
      tone: 'mid',
    },

    // --- Tall structures ---
    {
      name: 'water-tower',
      description: 'Rooftop tank on legs — a reservoir or buffer holding reserve capacity',
      kit: 'lathe + tube',
      recipe: 'Tank: lathe barrel (r:10, h:16) with a conical roof (h:5). Legs: 4 tubes (r:0.8, h:14) splayed slightly, cross-braced by thin tubes. Ladder on one leg. Tone: mid (weathered wood or steel)',
      tone: 'mid',
    },
    {
      name: 'radio-tower',
      description: 'Lattice antenna mast — broadcast, signalling, reach',
      kit: 'tube',
      recipe: 'Tapered lattice: 3-4 vertical tubes (r:0.6) converging from base (w:12) to top (w:2) over h:80. Horizontal rings every 10 units, diagonal braces. Beacon: small lit sphere on top. Tone: mid (steel)',
      tone: 'mid',
    },
  ],

  materials: {
    palette: 'Urban neutral: concrete (#a0a0a0), brick (#a05030), asphalt (#3a3a3a), glass (#88bbdd), steel (#707880), park green (#5a8a4a), signal yellow (#e8c020)',
    accent: 'Signal yellow for cranes, signals and the active element; park green for zones that are healthy or open',
    texture: 'Faint brick coursing on brick faces, window grids on glass, dashed lane lines on asphalt',
    note: 'Hard-edged and orthogonal. Roads are dark and flat, buildings carry the height and the tone range, and only one element in the scene is lit',
  },

  antiPatterns: [
    'Skyline silhouettes with no street level (always show roads and ground)',
    'Random building heights with no meaning (heights should encode load, size, or importance)',
    'Realistic cars and people (use abstract blocks or dots for traffic)',
    'Curvy organic paths (keep roads orthogonal; curves only for bridges and tubes)',
    'Dense clutter of street furniture (a few pieces per block are enough)',
  ],

  defaultStyle: 'wireframe',
};

registerDomain(domain);
export default domain;
