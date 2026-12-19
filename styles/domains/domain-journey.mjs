// Journey / Path domain vocabulary
// Source: Lakoff & Johnson "life is a journey" / "purposes are destinations" + cartographic tradition
// Highlights: stages, progress, milestones, obstacles, destination, direction, choice

import { registerDomain } from './domain-core.mjs';

const domain = {
  name: 'journey',
  label: 'Journey & Path',
  description: 'A trail, canal, railway or harbor where travellers move through stages, pass milestones, face obstacles and choose directions toward a destination',
  highlights: 'progress as movement; stages and milestones; obstacles and crossings; choice at forks; destination and direction',
  hides: 'parallelism, internal structure of each stage, cost of the journey',
  aspects: ['stages', 'progress', 'milestones', 'obstacles', 'destination', 'direction',
            'choice', 'transition', 'orientation', 'rest', 'setback', 'guidance'],

  scenes: [
    'Mountain trail with switchbacks, milestone markers and a summit flag',
    'Canal lock system raising a boat level by level',
    'Railway junction with signal tower and diverging tracks',
    'Hiking trail map with terrain, contour lines and route markers',
    'Compass on a topographic map with a plotted bearing',
    'Harbor with boats at different berths and a lighthouse',
  ],

  parts: [
    // --- Path and structure (path = process, workflow, pipeline) ---
    {
      name: 'path-segment',
      description: 'A curved stretch of trail — one step of a process or pipeline',
      kit: 'extrude',
      recipe: 'Low curved slab (w:10, h:1.5) following a bezier plan outline, with edge faces stepped slightly. Chain segments end to end; the lit segment marks the current stage. Tone: mid (trail brown)',
      tone: 'mid',
      variants: ['straight (len:24)', 'bend (90 degree arc)', 'switchback (hairpin)'],
    },
    {
      name: 'milestone-marker',
      description: 'Numbered stone post — a checkpoint, version or release',
      kit: 'cylinder + faceText',
      recipe: 'Small cylinder (r:3, h:8) with a domed cap (lathe, r:3 to r:2.2). Number or version on the front face via faceText. Set beside the path at regular spacing. Tone: mid (stone grey)',
      tone: 'mid',
    },
    {
      name: 'signpost',
      description: 'Pole with directional arrows — routing, documentation, guidance',
      kit: 'tube + extrude',
      recipe: 'Vertical tube (r:1, h:28). 2-3 arrow slabs (w:14, h:3, d:1.2, pointed tip) stacked at different heights, each rotated to a different bearing. faceText label on each arrow',
      tone: 'mid',
    },
    {
      name: 'bridge',
      description: 'Arched span over a gap — a transition or overcoming an obstacle',
      kit: 'extrude',
      recipe: 'Deck slab (w:8, h:1.5, len:30) lifted on an arched underside: plan profile with a circular-arc cutout (rise:8). Low parapet slabs (h:2) on both edges. Abutments are two stone blocks at the ends. Tone: mid',
      tone: 'mid',
    },
    {
      name: 'mountain',
      description: 'Peak of stacked tapering slabs — the goal or achievement',
      kit: 'extrude',
      recipe: 'Five to seven slabs (h:8 each) with plan outlines shrinking 15% per layer and rotated 8 degrees. Summit slab is smallest. Snowcap: top slab in tone hi. Switchback path winds up the sides',
      tone: 'mid',
    },
    {
      name: 'valley',
      description: 'U-shaped gap between slopes — a setback or low point',
      kit: 'extrude',
      recipe: 'Two tall slab masses (h:20) with a U-shaped notch between them cut in the plan outline (width:16, floor depth:12). Floor slab sits lower with a dark tone. Path dips down and rises on the far side',
      tone: 'lo',
    },
    {
      name: 'compass',
      description: 'Disc with needle — orientation, strategy, direction',
      kit: 'lathe + extrude',
      recipe: 'Lathe disc (r:12, h:2) with raised rim ring. Needle: thin diamond extrusion (len:16, w:2.5) pivoting on a small center cylinder (r:1). N/E/S/W ticks as short slabs on the rim. Needle tip in accent red, rotates to the bearing',
      tone: 'hi',
    },
    {
      name: 'map',
      description: 'Flat sheet with routes — a plan, overview or architecture',
      kit: 'extrude + tube',
      recipe: 'Thin slab (w:44, d:32, h:0.8) in map cream with a folded edge. Top face: dashed route lines (tube r:0.25), contour curves in faint tone, small X marker at the destination. Corners pinned by tiny cylinders',
      tone: 'hi',
    },
    {
      name: 'campsite-tent',
      description: 'Tent beside a fire ring — a rest point, stable state, checkpoint',
      kit: 'extrude + cylinder',
      recipe: 'Triangular prism: extruded A-frame (w:16, h:12, d:20). Door flap as an angled thin slab. Beside it a small cylinder (r:3, h:2) for the fire ring with a lit ember disc on top. Tone: hi tent, lo ring',
      tone: 'hi',
    },
    {
      name: 'flag',
      description: 'Pennant on a pole — destination reached, claimed or marked',
      kit: 'tube + extrude',
      recipe: 'Tube pole (r:0.7, h:24) with a small ball cap. Thin slab pennant (w:12, h:7, d:0.4) attached near the top with a gentle two-segment wave. The lit accent: the thing the reader watches',
      tone: 'lit',
    },
    {
      name: 'checkpoint-gate',
      description: 'Posts and crossbar over the path — a gate, approval, quality check',
      kit: 'tube',
      recipe: 'Two vertical tubes (r:1.2, h:22) spaced 18 apart on the path edges, a horizontal tube crossbar (r:1) across the top with a hanging faceText plate. Open state: crossbar lifted at one end',
      tone: 'mid',
    },
    {
      name: 'stepping-stones',
      description: 'Line of discs across water — incremental, risky progress',
      kit: 'cylinder',
      recipe: '5-7 low discs (r:3-4, h:1.5) in a gently curving line, spacing 7-9, each with slightly different radius and 1-unit height variation. Water slab (tone faint) beneath. Tone: mid (stone grey)',
      tone: 'mid',
    },
    {
      name: 'spyglass',
      description: 'Telescope — foresight, looking ahead to the destination',
      kit: 'lathe',
      recipe: 'Three telescoping lathe sections (r:2.2, r:1.8, r:1.4; each len:8) with ring collars between them and a lens disc at the front. Angled upward on a small tripod of three thin tubes. Tone: mid',
      tone: 'mid',
    },
    {
      name: 'walking-stick',
      description: 'Staff for the traveller — support, a tool carried along the way',
      kit: 'tube',
      recipe: 'Tube (r:0.8, len:32) with a slight S-curve via two bend points, a knob cap at the top (small lathe sphere r:1.4) and a pointed ferrule at the bottom. Leaning against a marker or rock',
      tone: 'lo',
    },
    {
      name: 'cairn',
      description: 'Stack of stones — a trail marker proving others came this way',
      kit: 'cylinder',
      recipe: 'Four to five stacked cylinders (r:5 down to r:2, h:2.5 each), each offset 0.5-1 unit sideways and rotated for a hand-stacked look. Tone: mid with the top stone in hi',
      tone: 'mid',
    },
    {
      name: 'log-bridge',
      description: 'Fallen log across a gap — a makeshift crossing, a workaround',
      kit: 'tube',
      recipe: 'Thick tube (r:2.5, len:30) spanning the gap with its ends resting on banks, slight sag in the middle. Cut end faces show ring detail (concentric ticks). Optional rope handrail: thin tube on two stakes',
      tone: 'lo',
    },
    {
      name: 'canal-lock',
      description: 'Chambered water step with gates — staged elevation gain, controlled transition',
      kit: 'extrude + tube',
      recipe: 'U-shaped stone chamber (len:36, w:14, wall h:10) with a water slab inside at a set level. Gate: two angled slabs at each end with a tube beam arm. Chain several at rising heights as a staircase. Tone: mid walls, hi water',
      tone: 'mid',
    },
  ],

  materials: {
    palette: 'Trail brown (#8a7050), stone grey (#a0a098), map cream (#f0e8d0), forest green (#3a5a2a), sky blue (#88b8d8), flag red (#c83030), distance purple (#6a5a8a)',
    accent: 'Flag red for destination and current position, sky blue for water and open air, distance purple for far terrain and the horizon',
    texture: 'Pebble stipple on trail, horizontal strata on rock, contour lines on the map, ripple lines on water',
    note: 'Matte and weathered, with warm ground and cool distance. Value fades toward the horizon so the destination reads as far away',
  },

  antiPatterns: [
    'Straight, perfectly even roads (let paths curve, climb and vary in width)',
    'Glossy asphalt or modern highway signage (use stone, timber and painted wood)',
    'Showing the destination as already reached unless the story is arrival',
    'Compass needle pointing at nothing (it should align with the bearing the figure explains)',
    'Crowded scenes with many travellers (one or two figures or boats are enough)',
  ],

  defaultStyle: null,
};

registerDomain(domain);
export default domain;
