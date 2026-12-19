// Farm / Agriculture domain vocabulary
// Source: Kövecses "agriculture" domain + woodcut almanac and pastoral print tradition
// Highlights: seasons, cycles, harvest, yield, rotation, resources, sustainability, scale

import { registerDomain } from './domain-core.mjs';

const domain = {
  name: 'farm',
  label: 'Farm & Agriculture',
  description: 'A farmyard, field, or orchard where resources are stored, distributed, cycled through seasons, and harvested as yield',
  highlights: 'seasons and cycles; harvest as output; yield; rotation and scheduling; resources; sustainability; scale',
  hides: 'speed, real-time response, individual precision, abrupt change',
  aspects: ['seasons', 'cycles', 'harvest', 'yield', 'rotation', 'resources',
            'sustainability', 'scale', 'storage', 'boundaries', 'distribution', 'lifecycle'],

  scenes: [
    'Farmyard with barn and silo, fence line and gate',
    'Field with crop rows and an irrigation channel',
    'Windmill on a hill with a weather vane nearby',
    'Orchard with fruit trees, hay bales and a wheelbarrow',
    'Hen house with nesting boxes and a feed bin',
    'Market stall with produce, milk pails and a scale',
  ],

  parts: [
    // --- Structures ---
    {
      name: 'barn',
      description: 'Big storage building — represents a repository, warehouse, or main store of work',
      kit: 'extrude + slabOf',
      recipe: 'Tall box (w:60, d:44, h:36) with a peaked roof slab (two tilted slabs meeting at a ridge, overhang 3). Double door on the gable face with an X-brace (thin extrudes). Hayloft hatch above. Tone: mid walls, hi roof face, lo door',
      tone: 'mid',
    },
    {
      name: 'silo',
      description: 'Tall grain tower — represents isolated storage or a data silo',
      kit: 'lathe',
      recipe: 'Lathe profile: cylinder (r:12, h:50) with a domed top (hemisphere r:12). 4-5 thin hoop rings (r:12.4, h:0.8) up the shaft. Small ladder as a tube strip on one side. Tone: hi on lit side, lo on far side',
      tone: 'hi',
    },
    {
      name: 'windmill',
      description: 'Wind-driven mill — represents energy and processing power',
      kit: 'cylinder + extrude',
      recipe: 'Tower: tapered cylinder (r:10 base to r:6 top, h:60) with a small cap. Four blades: long thin extruded lattice frames (w:4, l:34, h:1) crossed at the hub, set at a slight twist. Hub: tiny cylinder. Blades animate with a slow rotate. Tone: mid tower, lit blades',
      tone: 'lit',
    },
    {
      name: 'hen-house',
      description: 'Small coop with nesting boxes — represents a unit that produces small steady output',
      kit: 'extrude + slabOf',
      recipe: 'Low box (w:28, d:20, h:16) with a single-pitch roof slab. A ramp slab down to the ground. Row of 3 open nesting boxes along one side (tiny open-top boxes). Tone: mid',
      tone: 'mid',
    },

    // --- Boundaries and access ---
    {
      name: 'fence',
      description: 'Post-and-rail fence — represents a boundary, access control, or permission line',
      kit: 'tube',
      recipe: 'Posts: tube (r:1.2, h:14) every 12 units. Two horizontal rails: tube (r:0.8) at h:6 and h:11 running post to post. Slight lean on a post or two for a worn look. Fence white (#e8e4d8)',
      tone: 'hi',
    },
    {
      name: 'gate',
      description: 'A fence opening — represents a controlled entry point or permission check',
      kit: 'tube',
      recipe: 'Frame: 4 tubes (r:0.9) forming a rectangle (w:20, h:12). Bars: 3 horizontal tubes (r:0.6) plus one diagonal brace. Hinge post on one side, latch block on the other. Can be drawn open at an angle to show access granted',
      tone: 'hi',
    },

    // --- Fields and water ---
    {
      name: 'field-plot',
      description: 'Textured field slab — represents a workspace, data source, or production area',
      kit: 'slabOf + dots',
      recipe: 'Slab (w:70, d:50, h:3). Top face gets crop rows: parallel dot lines (spacing 5, tone faint) running along one axis. Optional furrow lines between rows. Tone: lo soil with hi row dots. Vary row direction between plots to show rotation',
      tone: 'lo',
    },
    {
      name: 'irrigation-channel',
      description: 'Water ditch between plots — represents a data pipeline or distribution line',
      kit: 'extrude + tube',
      recipe: 'Shallow trench: open-top extruded channel (w:5, h:2) cut along the field edge, with a thin tube (r:0.8) of water flowing inside. Small sluice gates (tiny slabs) at branch points. Flow animation along the channel',
      tone: 'mid',
    },
    {
      name: 'water-trough',
      description: 'Livestock water trough — represents a buffer or shared resource pool',
      kit: 'extrude',
      recipe: 'Open-top box (w:20, d:7, h:6) with wall thickness 1. Inner water slab sits 1 below the rim, tone lit. Two small legs or end blocks. Tone: mid wood, lit water',
      tone: 'mid',
    },

    // --- Machines and carriers ---
    {
      name: 'tractor',
      description: 'Farm machine — represents heavy compute or a workhorse process',
      kit: 'extrude + lathe',
      recipe: 'Simplified body: box (w:22, d:12, h:8) with a smaller cab box above and a hood box in front. Exhaust: thin tube (r:0.6, h:8). Wheels: lathe discs, rear pair large (r:8, w:3), front pair small (r:4, w:2), with hub rings. Tone: mid body, lo tires',
      tone: 'mid',
    },
    {
      name: 'wheelbarrow',
      description: 'One-wheel hand cart — represents a small manual transfer of goods',
      kit: 'lathe + tube',
      recipe: 'Bucket: lathe open tray profile (r:8 top tapering to r:5, h:6) squashed to an oval. Handles: 2 tubes (r:0.7, l:18) from bucket to the grips. Front wheel: lathe disc (r:4, w:1.5) on a short axle. Two tube legs at the rear',
      tone: 'mid',
    },

    // --- Produce and animals ---
    {
      name: 'hay-bale',
      description: 'Rolled hay — represents stored reserve or accumulated yield',
      kit: 'cylinder',
      recipe: 'Cylinder lying on its side (r:7, w:9) with the axis horizontal. End faces carry a spiral line (concentric faint rings). Wrap lines as 2-3 thin bands. Stack 2-3 in a pyramid. Wheat gold (#d4a840)',
      tone: 'lit',
    },
    {
      name: 'chicken',
      description: 'A hen — represents a small autonomous worker or unit of output',
      kit: 'lathe',
      recipe: 'Body: lathe ovoid (r:3, h:5), tail wedge behind, small sphere head (r:1.4) with a tiny beak extrude and a red comb dot. Two thin tube legs (r:0.3, h:2). Scatter 2-4 at different headings near the hen house',
      tone: 'hi',
    },
    {
      name: 'milk-pail',
      description: 'Milk bucket — represents a measured batch of output',
      kit: 'lathe',
      recipe: 'Lathe profile: slightly tapered bucket (r:4 top, r:3 base, h:7) with a rim lip ring. Bail handle: thin tube arc across the top. Milk surface slab inside, tone lit',
      tone: 'mid',
    },
    {
      name: 'feed-bin',
      description: 'Open feed container — represents an input queue or supply hopper',
      kit: 'lathe',
      recipe: 'Open-top lathe bucket (r:7 top, r:5 base, h:9) with wall thickness 1. Grain mound inside as a low dome, wheat gold, with stipple dots. Two band rings around the outside',
      tone: 'mid',
    },

    // --- Markers and indicators ---
    {
      name: 'scarecrow',
      description: 'Field guardian — represents a monitor or passive protection',
      kit: 'tube',
      recipe: 'Vertical pole tube (r:0.9, h:24) with a crossbar tube (r:0.7, l:18) at h:17 for arms. Head: small lathe sphere (r:2.5) on top with a flat hat disc. Straw wisps at the cuffs as tiny tube stubs. Slight tilt, tone: mid',
      tone: 'mid',
    },
    {
      name: 'weather-vane',
      description: 'Rooftop wind direction marker — represents a signal that shows direction or trend',
      kit: 'tube + extrude',
      recipe: 'Pole: tube (r:0.5, h:14) with 2 crossing direction arms (tube r:0.3, l:8). Arrow: thin extruded arrow shape (l:12, w:3, h:0.4) with a tail fin, pivoting on the pole top. Mounted on the barn ridge. Tone: lit accent',
      tone: 'lit',
    },
  ],

  materials: {
    palette: 'Barn red (#8a2a1a), wheat gold (#d4a840), field green (#4a6a2a), sky blue (#7ab4d8), earth brown (#5a4020), fence white (#e8e4d8)',
    accent: 'Wheat gold for harvest and yield, barn red for the main structure, sky blue for water and wind',
    texture: 'Plank lines on barn walls, row dots on fields, hatching on soil, straw stipple on hay',
    note: 'Everything reads as weathered and hand-made. Crisp ink outlines like an almanac print; shade with parallel hatching rather than smooth gradients',
  },

  antiPatterns: [
    'Factory or industrial farming imagery (use small-scale, hand-tended structures)',
    'Perfectly straight, new-looking fences and walls (add lean, wear, and gaps)',
    'Empty fields with no rows or texture (always show crop rows or furrows)',
    'Cartoon animals with faces and expressions (keep chickens small and simple)',
    'Glossy metal and plastic surfaces (use wood, straw, canvas, and iron)',
  ],

  defaultStyle: 'woodcut',
};

registerDomain(domain);
export default domain;
