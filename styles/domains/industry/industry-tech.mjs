// Tech / Software industry domain vocabulary
// Source: Kövecses "machine" and "conduit" domains + data-centre and telecom-exchange tradition
// Highlights: infrastructure made tangible; flow; isolation; routing; layers; scheduling
// Rule: software is always rendered as PHYSICAL hardware, never as a screenshot or UI

import { registerDomain } from '../domain-core.mjs';

const domain = {
  name: 'industry-tech',
  label: 'Tech & Software',
  description: 'A server room, control room, shipping yard, pneumatic tube network or electronics bench where abstract software concepts become tangible hardware',
  highlights: 'infrastructure as physical plant; data as cargo in flow; isolation and containment; routing and switching; layered storage; scheduled timing',
  hides: 'human interface, aesthetics, product emotion, anything not mechanical',
  aspects: ['infrastructure', 'networking', 'storage', 'pipeline', 'deployment', 'containers',
            'queues', 'scheduling', 'routing', 'configuration', 'caching', 'monitoring'],

  scenes: [
    'Server room with rows of racks, overhead cable runs and a raised floor',
    'Control room with a switchboard, status lights and monitor panels',
    'Shipping yard with stacked, labeled containers and a conveyor loading line',
    'Pneumatic tube network in a building cross-section, capsules travelling between floors',
    'Workshop bench with circuit boards, soldering iron and component trays',
    'Clock tower over a data hall, scheduling jobs by the hour',
  ],

  parts: [
    // --- Infrastructure ---
    {
      name: 'server-rack',
      description: 'Tall rack of stacked units: infrastructure, hosting, a fleet of machines',
      kit: 'extrude + slabOf',
      recipe: 'Open frame: 4 corner posts (tube r:1, h:60) with top and bottom slabs (w:30, d:24, h:2). Between them 8-10 server slabs (w:26, d:22, h:4) stacked with 1.5 gaps, each with 2 status dots and a vent line. Tone: lo (rack black). Light one unit as the subject',
      tone: 'lo',
    },
    {
      name: 'rack-rail',
      description: 'Mounting rail: the structure everything slots into',
      kit: 'tube',
      recipe: 'Straight tube (r:0.8) running the full rack height, with small dots every 6 units as mounting holes. Pair of rails per rack side. Tone: mid',
      tone: 'mid',
    },
    {
      name: 'hard-drive-stack',
      description: 'Stack of drives: storage tiers, database, durable state',
      kit: 'slabOf + dot',
      recipe: 'Stack of 4-6 slabs (w:20, d:14, h:3) with 1 unit gaps, each with a status dot at the front corner and a faceText label (hot, warm, cold). Top drive tone hi, lower drives mid then lo to show tiering',
      tone: 'mid',
    },
    {
      name: 'power-supply',
      description: 'Power unit: the energy source feeding the plant',
      kit: 'box + tube',
      recipe: 'Chunky box (w:16, d:12, h:10) with a grille of 4 vent lines on the front and a thick tube cable (r:1.2) leaving the back and curving to the rack. Tone: mid',
      tone: 'mid',
    },
    {
      name: 'cooling-fan',
      description: 'Cooling fan: capacity, load management, keeping the plant alive',
      kit: 'lathe + line',
      recipe: 'Thin lathe disc (r:8, h:1.5) in a square frame slab, with 6-7 curved vane lines radiating from a hub dot. Animate slow rotation. Tone: mid',
      tone: 'mid',
    },

    // --- Networking and flow ---
    {
      name: 'patch-panel',
      description: 'Patch panel with cables: networking, connections, routing between systems',
      kit: 'slab + dot + tube',
      recipe: 'Long slab (w:36, h:5, d:3) with a row of 12 dot ports. Tube cables (r:0.7, cable blue) plug into some ports and loop down in smooth arcs, ending at other ports or rack units. Light the connected ports, leave the rest dim',
      tone: 'mid',
    },
    {
      name: 'cable-bundle',
      description: 'Bundled cables: data pipeline, bus, many parallel streams',
      kit: 'tube',
      recipe: '5-7 parallel tubes (r:0.6) in different tones running together, held by 3 tie rings (small lathe bands). The bundle splits into single tubes at each end. Flow animation along the tubes',
      tone: 'mid',
    },
    {
      name: 'switchboard',
      description: 'Switchboard: API gateway, router, load balancer',
      kit: 'slab + dot + tube',
      recipe: 'Upright slab (w:30, h:24, d:3) with a grid of 4x6 dot jacks. Tube wires (r:0.5) with small plug dots link jacks in pairs; one wire is lit to show the active route. Tone: mid',
      tone: 'mid',
    },
    {
      name: 'pneumatic-tube',
      description: 'Pneumatic tube with capsule: message queue, async communication',
      kit: 'tube + lathe',
      recipe: 'Long tube (r:2) routed with right-angle bends between floors or stations. A capsule (lathe, r:1.6, h:6) rides inside, drawn clear through a cutaway. Queue: 2-3 capsules waiting at the intake. Tone: mid, capsule lit',
      tone: 'mid',
    },
    {
      name: 'conveyor-belt',
      description: 'Conveyor with packages: deployment pipeline, CI/CD stages',
      kit: 'slab + tube + box',
      recipe: 'Flat track slab (w:60, d:10, h:2) on two side rails, with 8 small tube rollers (r:1.2) along the top. 3-4 small box packages (w:6, d:6, h:5) ride on it, each larger or more finished toward the exit. Animate belt motion. Tone: lo',
      tone: 'lo',
    },

    // --- Logic, isolation, control ---
    {
      name: 'circuit-board',
      description: 'Circuit board: logic, processing, components wired together',
      kit: 'slab + dot + tube',
      recipe: 'Flat slab (w:34, d:26, h:1.5, tone lo) with dot components (r:1-2) and small box chips. Copper trace tubes (r:0.3) run at right angles linking them. One chip is taller and lit as the subject',
      tone: 'lo',
    },
    {
      name: 'shipping-container',
      description: 'Shipping container: Docker-style container, isolation, portable packaging',
      kit: 'box + slab',
      recipe: 'Thick-walled box (w:40, d:16, h:16) with vertical corrugation lines on the sides and a door slab on the end with two latch bars (tube r:0.5). faceText label on the side. Stack 2-3, one lit. Tone: mid',
      tone: 'mid',
    },
    {
      name: 'control-panel',
      description: 'Panel with toggle switches: feature flags, configuration',
      kit: 'slab + dot + tube',
      recipe: 'Slab (w:24, h:16, d:3) with a row of 6 toggles: each a tiny tube lever (r:0.5, h:3) on a dot base, tilted up for on, down for off. Label strip with faceText under each. Lit dot above each active switch',
      tone: 'mid',
    },
    {
      name: 'clock-tower',
      description: 'Clock tower: scheduler, cron, timed jobs',
      kit: 'extrude + lathe + line',
      recipe: 'Tall narrow box (w:14, d:14, h:50) with a pitched cap. Round clock face (lathe disc r:5) near the top with radialTicks and two hands. Tone: mid; hands lit',
      tone: 'mid',
    },
    {
      name: 'filing-drawer',
      description: 'Filing drawer: key-value store, cache, fast lookup',
      kit: 'box + slab',
      recipe: 'Cabinet box (w:20, d:16, h:12) with one drawer pulled open (slab front, handle dot, faceText key label). Inside: 4-5 thin card slabs standing on edge, one raised. Tone: mid',
      tone: 'mid',
    },

    // --- Signals and monitoring ---
    {
      name: 'status-light',
      description: 'Status light: health, state, pass or fail',
      kit: 'cylinder',
      recipe: 'Small cylinder (r:1.5, h:3) on a short base. Tone lit for green/ok, amber for warning, lo for off. Use in rows of 3-5 on panels and racks',
      tone: 'lit',
    },
    {
      name: 'antenna',
      description: 'Antenna mast: wireless, external connectivity, the edge',
      kit: 'tube',
      recipe: 'Vertical tube pole (r:0.8, h:40) with 3 horizontal tube cross-arms (r:0.5, w:14, 10, 6) shrinking toward the top. Small dot at each arm tip. Tone: mid; top dot lit',
      tone: 'mid',
    },
    {
      name: 'monitor-panel',
      description: 'Monitor panel with line graph: metrics, observability, load over time',
      kit: 'slab + faceText',
      recipe: 'Thin slab (w:30, h:20, d:2, tone lo) on a short stand. Face gets a line graph drawn via faceText strokes: axis lines plus a polyline in lit tone, with 2-3 grid lines. A physical instrument, not a screenshot',
      tone: 'lo',
    },
  ],

  materials: {
    palette: 'Server grey (#4a4a50), cable blue (#2a5aa0), rack black (#1a1a20), LED green (#40c060), warning amber (#e8a020), copper trace (#c08050)',
    accent: 'LED green for healthy and active, warning amber for degraded states, cable blue for data in flow',
    texture: 'Brushed metal on racks, fine ribbing on cables, vent slots on panels, copper lines on boards',
    note: 'Cool, dark and mechanical. Only LEDs and active cables glow; everything else is matte metal and plastic. Every software idea is a machine you could touch',
  },

  antiPatterns: [
    'Screenshots, UI mockups or browser windows (software must be hardware)',
    'Floating clouds, glowing globes or abstract network nodes (use racks, cables and panels)',
    'Binary digits or code text rain (use labeled plates and indicator lights)',
    'Laptops as the main subject (use racks and boards)',
    'Every light on at once (light only the subject so the status reads)',
  ],

  defaultStyle: 'neon',
};

registerDomain(domain);
export default domain;
