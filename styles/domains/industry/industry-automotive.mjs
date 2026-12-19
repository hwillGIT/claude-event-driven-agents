// Automotive / Manufacturing industry domain vocabulary
// Source: assembly-line, garage and motorsport pit-lane visual traditions
// Highlights: sequential flow, interchangeable parts, precision, maintenance, throughput

import { registerDomain } from '../domain-core.mjs';

const domain = {
  name: 'automotive',
  label: 'Automotive & Manufacturing',
  description: 'An assembly line, mechanic\'s garage, pit lane, or parts warehouse where vehicles are built, tuned, monitored and serviced',
  highlights: 'sequential flow; interchangeable parts; precision tolerances; monitoring; planned maintenance; throughput',
  hides: 'organic growth, ambiguity, human emotion, creative improvisation',
  aspects: ['pipeline', 'assembly', 'throughput', 'monitoring', 'maintenance', 'modularity',
            'gating', 'configuration', 'audit', 'resources', 'platform', 'hotfix'],

  scenes: [
    'Assembly line with stations, conveyor and robot arms',
    'Mechanic\'s garage with hydraulic lift, tool chest and workbench',
    'Dashboard instrument cluster cutaway with gauges and warning lights',
    'Pit stop crew working on a car with tire stack and signal light',
    'Parts warehouse with shelved bins and labeled components',
  ],

  parts: [
    // --- Line and machinery ---
    {
      name: 'conveyor-belt',
      description: 'Assembly conveyor — represents a pipeline carrying work items station to station',
      kit: 'slab + tube',
      recipe: 'Long slab track (w:120, d:14, h:3) with tube rollers (r:1.5) spaced every 6 units along the top. Side rails: two thin slabs. Items ride on top; flow animation on the roller line. Tone: mid',
      tone: 'mid',
    },
    {
      name: 'robot-arm',
      description: 'Articulated welding or assembly arm — represents an automated pipeline stage',
      kit: 'tube + cylinder',
      recipe: 'Base cylinder (r:6, h:4), two tube segments (r:2, len:20 and 16) joined by cylinder joints (r:3). End effector: small tube claw with two prongs. Poses at an angle over the conveyor. Tone: mid, warning-yellow accent',
      tone: 'mid',
    },
    {
      name: 'tire',
      description: 'Wheel and tire — represents an interchangeable component or module',
      kit: 'lathe',
      recipe: 'Torus profile (outer r:14, tube r:5) with a hub disc (r:8) and 5 lug nuts as tiny cylinders. Tread: faint ticks around the outer edge. Tone: lo (rubber), chrome hub in hi',
      tone: 'lo',
      variants: ['small-wheel (r:9)', 'spare-tire (leaning on shelf)', 'tire-stack (3 stacked)'],
    },
    {
      name: 'engine-block',
      description: 'Engine block — represents the core system or runtime',
      kit: 'slab + cylinder',
      recipe: 'Thick slab (w:40, d:22, h:20) with 4 cylinder bores cut into the top face (r:4.5, inset ring). Oil pan: narrower slab below. Bolt heads: tiny cylinders on the perimeter. Tone: mid',
      tone: 'mid',
    },
    {
      name: 'car-body-shell',
      description: 'Unpainted body shell — represents the framework or platform being built on',
      kit: 'extrude',
      recipe: 'Side-profile outline extruded (w:70, h:20, d:28): hood, cabin step, trunk. Window openings as inset cutouts, wheel arches as semicircle notches. Tone: mid, racing-red on the lit variant',
      tone: 'mid',
    },
    // --- Instruments and controls ---
    {
      name: 'dashboard-cluster',
      description: 'Instrument cluster — represents a monitoring dashboard of KPIs',
      kit: 'slab + cylinder',
      recipe: 'Curved slab hood (w:60, h:14, d:8) holding 3 circular gauge faces (r:6) set into the face. Each gauge: ring, needle (thin tube), tick marks. Warning lights: tiny cylinders in a row on top. Tone: lo',
      tone: 'lo',
    },
    {
      name: 'fuel-gauge',
      description: 'Fuel gauge — represents resource monitoring or budget remaining',
      kit: 'cylinder + radialTicks',
      recipe: 'Short cylinder (r:7, h:2) with radialTicks around a 180-degree arc on its face; E and F end marks; needle as thin tube pivoting at center. The needle position is the lit accent. Tone: mid',
      tone: 'mid',
    },
    {
      name: 'gear-shifter',
      description: 'Gear shifter — represents mode switching or configuration selection',
      kit: 'tube + lathe',
      recipe: 'Base plate slab (w:10, d:16, h:1) with an H-pattern gate slot. Tube lever (r:1, h:14) rising from a pivot, topped by a lathe knob (r:2.5). Position labels P R N D via faceText. Tone: mid',
      tone: 'mid',
    },
    {
      name: 'steering-wheel',
      description: 'Steering wheel — represents direction control or operator input',
      kit: 'lathe + tube',
      recipe: 'Lathe ring (outer r:12, tube r:1.5), hub disc (r:3) and 3 tube spokes (r:0.8) at 120 degrees. Tilted toward the viewer on a short column tube. Tone: lo (leather), chrome hub',
      tone: 'lo',
    },
    {
      name: 'headlight',
      description: 'Headlight — represents attention, a probe, or a signal beam',
      kit: 'lathe',
      recipe: 'Lathe disc (r:7, h:3) with a concave reflector profile and a small lens disc (r:2) at center. Chrome bezel ring. Light cone as faint hatch lines ahead. Lit accent when active',
      tone: 'lit',
    },
    {
      name: 'spark-plug',
      description: 'Spark plug — represents a trigger or ignition event',
      kit: 'lathe + tube',
      recipe: 'Lathe body: hex nut section (r:2.5), ceramic insulator (r:1.8, h:10) with ribs, terminal cap on top. Electrode: bent tube (r:0.4) at the base. Spark: lit tick between gap. Tone: hi (ceramic)',
      tone: 'hi',
    },
    // --- Garage and flow control ---
    {
      name: 'hydraulic-lift',
      description: 'Garage lift — represents the dev environment raising a system for inspection',
      kit: 'tube + slab',
      recipe: 'Two vertical tube posts (r:2.5, h:50) with slab arms (w:40, d:4, h:2) holding the car body, and a base slab with a piston tube (r:1.5). Warning-yellow stripe on arms. Tone: mid',
      tone: 'mid',
    },
    {
      name: 'tool-chest',
      description: 'Rolling tool chest — represents a toolkit or utility library',
      kit: 'box + slab',
      recipe: 'Box body (w:28, d:16, h:34) with 4-5 drawer slabs (h:5, inset 0.5) each with a tiny slab handle. Caster wheels: 4 small lathe discs. Top lid slab slightly larger. Tone: mid, racing-red body',
      tone: 'mid',
    },
    {
      name: 'wrench',
      description: 'Open-end wrench — represents a maintenance action or manual intervention',
      kit: 'extrude',
      recipe: 'Extruded outline (len:30, w:4, h:1.2): a flat handle widening to a C-shaped jaw at one end, ring at the other. Lean on the tool chest or lay on the bench at an angle. Tone: hi (chrome)',
      tone: 'hi',
    },
    {
      name: 'traffic-light',
      description: 'Traffic signal — represents a gate, approval or flow control',
      kit: 'tube + cylinder',
      recipe: 'Tube pole (r:1.5, h:40) with a slab housing (w:8, h:22) holding three stacked cylinders (r:2.5) for red, yellow, green. Only the active lamp is lit; others faint. Tone: lo housing',
      tone: 'lo',
    },
    {
      name: 'parts-bin',
      description: 'Open-top bin on a shelf — represents a component library or package registry',
      kit: 'box + slab',
      recipe: 'Open-top box (w:16, d:12, h:10) with a front label slab carrying faceText. Sits on a shelf slab (w:60, d:14) supported by tube uprights. Loose parts (small cylinders, gears) visible inside. Tone: lo',
      tone: 'lo',
    },
  ],

  materials: {
    palette: 'Steel grey (#707880), racing red (#c02020), asphalt (#3a3a3a), chrome (#b0b8c0), warning yellow (#e8c020), rubber black (#1a1a1a), oil (#2a2a1a)',
    accent: 'Racing red for the focal body or chest, warning yellow for hazards and active signals',
    texture: 'Brushed streaks on steel, tread ticks on rubber, diagonal hazard stripes, oil stains as faint stipple on the floor',
    note: 'Hard industrial surfaces with crisp edges. Chrome gets the only highlights; rubber and oil stay dark and matte',
  },

  antiPatterns: [
    'Organic curves or plants (use machined, precise geometry)',
    'Soft pastel colors (stay with steel, asphalt and signal colors)',
    'Unaligned parts on the conveyor (keep stations evenly spaced)',
    'Decorative gauges with no reading (every needle points at a value)',
    'Clean, empty floors (add oil marks, hazard stripes, tool clutter)',
  ],

  defaultStyle: 'blueprint',
};

registerDomain(domain);
export default domain;
