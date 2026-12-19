// Classroom / Laboratory domain vocabulary
// Source: Kövecses "learning/experiment" domain + science-education illustration tradition
// Highlights: observation, hypothesis testing, measurement, demonstration, isolated experiments

import { registerDomain } from './domain-core.mjs';

const domain = {
  name: 'classroom',
  label: 'Classroom & Laboratory',
  description: 'A school classroom, science lab bench, or observatory where ideas are demonstrated, tested, measured and recorded',
  highlights: 'learning and experimentation; hypothesis testing; observation and measurement; demonstration; isolated trials; record keeping',
  hides: 'production pressure, scale, adversarial conditions',
  aspects: ['learning', 'experiment', 'hypothesis', 'observation', 'measurement',
            'demonstration', 'debugging', 'documentation', 'notification', 'benchmark', 'audit'],

  scenes: [
    'Science lab bench with beakers, flasks and a Bunsen burner',
    'Classroom with blackboard, rows of desks and a teacher\'s globe',
    'Observatory with a telescope under a slit dome',
    'Weather station with instruments, a vane and a rain gauge',
    'Chemistry station with a test tube rack and labeled reagents',
    'Microscope bench with slides, a notebook and a magnifier',
    'Library corner with textbooks, a globe and a reading desk',
  ],

  parts: [
    // --- Furniture and display ---
    {
      name: 'blackboard',
      description: 'Blackboard on an easel frame — represents display, presentation, shared state',
      kit: 'slabOf + tube',
      recipe: 'Tall slab (w:60, d:2, h:40, r:1) in blackboard green, framed by a slightly larger wooden slab behind. Easel: two tube legs angled back plus a crossbar. Chalk ledge: thin slab at the base with a chalk stub. faceText in chalk white for the current state',
      tone: 'lo',
      variants: ['whiteboard (lab white face, marker tray)'],
    },
    {
      name: 'desk',
      description: 'Student desk — an individual workspace or context',
      kit: 'slabOf + tube',
      recipe: 'Top slab (w:30, d:20, h:2, r:1) on four tube legs (r:1, h:20). Optional lower shelf slab. Bevel 0.5',
      tone: 'mid',
    },
    {
      name: 'chair',
      description: 'Simple classroom chair — the occupant of a workspace',
      kit: 'slabOf + tube',
      recipe: 'Seat slab (w:14, d:14, h:1.5, r:1) on four tube legs (r:0.8, h:12). Back: thin slab (w:14, d:1.5, h:12) rising from the rear edge, supported by two tube posts',
      tone: 'mid',
    },
    {
      name: 'wall-clock',
      description: 'Wall clock — represents time, schedule, timeout',
      kit: 'cylinder + radialTicks',
      recipe: 'Cylinder face (r:8, h:2) mounted on the wall plane. radialTicks around the rim, 12 major ticks. Two pointer lines (hour, minute). Thin bezel ring in brass',
      tone: 'hi',
    },
    {
      name: 'globe-on-stand',
      description: 'Desk globe — represents a world model or overview',
      kit: 'lathe + tube',
      recipe: 'Sphere: lathe (r:9) with a tilted axis ring (thin lathe torus, brass). Stand: tube arc cradling the sphere, tube post (r:1, h:8) and a flat disc base (r:6, h:1). Meridian lines via lineSvg',
      tone: 'mid',
    },

    // --- Inspection and measurement ---
    {
      name: 'microscope',
      description: 'Microscope — represents debugging and deep inspection',
      kit: 'tube + lathe',
      recipe: 'Body: curved tube arm (r:1.8, h:22) on a slab base (w:16, d:12, h:2). Eyepiece: lathe cylinder (r:1.5, h:6) angled at top. Objective: lathe cone (r:1.2, h:5) pointing down at a small stage slab. Brass finish with lab white base',
      tone: 'hi',
    },
    {
      name: 'magnifying-glass',
      description: 'Hand lens — represents a focused look at one detail',
      kit: 'lathe + tube',
      recipe: 'Ring: lathe torus (r:7, tube r:0.8) in brass. Lens: disc (r:6.2, h:0.2) in glass clear, lighter fill. Handle: tube (r:1, h:12) with a rounded grip end',
      tone: 'hi',
    },
    {
      name: 'ruler',
      description: 'Ruler — represents a standard, measurement or benchmark',
      kit: 'slabOf + sideTicks',
      recipe: 'Long thin slab (w:36, d:4, h:0.6). Tick marks along one long edge: short every unit, long every five. Tiny faceText numerals at the long ticks',
      tone: 'hi',
    },
    {
      name: 'hourglass',
      description: 'Hourglass — represents elapsed time, a bounded process',
      kit: 'lathe + slabOf + tube',
      recipe: 'Two lathe cones joined at their necks (r:5 at ends, r:0.8 at neck, total h:14) in glass clear. Sand: small pile at the bottom, thin stream at the neck. Frame: two slab discs (r:6, h:1) top and bottom joined by three tube posts',
      tone: 'mid',
    },

    // --- Experiment apparatus ---
    {
      name: 'test-tube',
      description: 'Test tube — an isolated experiment or A/B variant',
      kit: 'lathe',
      recipe: 'Thin lathe cylinder (r:1.5, h:12) with rounded closed bottom, open top with a slight lip. Liquid: inner disc at mid height, tone by reagent. Glass clear',
      tone: 'hi',
    },
    {
      name: 'test-tube-rack',
      description: 'Test tube rack — a set of parallel experiments',
      kit: 'slabOf + tube',
      recipe: 'Base slab (w:24, d:8, h:1.5). Upper holder slab (w:24, d:8, h:1) raised on four tube posts, with a row of 5 circular holes (plan outlines). Test tubes seated in holes, each with a different liquid tone',
      tone: 'mid',
    },
    {
      name: 'beaker',
      description: 'Beaker — a vessel for mixing and measuring',
      kit: 'lathe',
      recipe: 'Lathe cylinder (r:5, h:10) open at the top with a rolled rim and a small pour spout notch. Graduations via sideTicks. Liquid: inner disc, tone by reagent. Glass clear',
      tone: 'mid',
      variants: ['flask (conical profile, narrow neck)', 'tall-beaker (h:14)'],
    },
    {
      name: 'bunsen-burner',
      description: 'Bunsen burner — represents the energy driving an experiment',
      kit: 'tube + cylinder',
      recipe: 'Vertical tube barrel (r:1.2, h:12) on a small cylinder base (r:4, h:2). Air collar: short ring near the bottom. Flame: optional WebGL blue-orange wisp, or a small cone in the lit accent. Brass finish',
      tone: 'hi',
    },

    // --- Notification and records ---
    {
      name: 'bell',
      description: 'Handbell — represents a notification, event or trigger',
      kit: 'lathe + tube',
      recipe: 'Dome: lathe profile (r:6 at lip, flaring, h:7) in brass. Mounted on a tube post (r:0.8, h:6) with a small striker ball. Motion: gentle swing when fired',
      tone: 'hi',
    },
    {
      name: 'notebook',
      description: 'Lab notebook — a log, journal or audit trail',
      kit: 'slabOf',
      recipe: 'Stack of thin slabs: cover (w:16, d:22, h:0.5), page block of 3 cream layers (h:0.4 each, slightly inset), top page lifted slightly open. faceText lines for entries. Ribbon: thin tube hanging off the spine',
      tone: 'lo',
    },
    {
      name: 'textbook',
      description: 'Textbook — documentation and reference',
      kit: 'slabOf',
      recipe: 'Thick slab (w:16, d:22, h:3) with cover and page block layers. Spine in brass lettering via faceText. Often stacked in a short pile beside the desk',
      tone: 'mid',
    },
    {
      name: 'pencil',
      description: 'Pencil — the small tool that records an observation',
      kit: 'extrude',
      recipe: 'Hexagonal extrude (r:0.8, length:18) in pencil yellow. Tip: tiny cone in wood tone with graphite point. Brass ferrule and pink eraser at the other end',
      tone: 'hi',
    },
  ],

  materials: {
    palette: 'Chalk white (#f0ede4), blackboard green (#1a3a2a), lab white (#f4f4f0), brass instruments (#b8944a), notebook cream (#f8f0d8), pencil yellow (#e8c830), glass clear (#c8dce8)',
    accent: 'Brass for instruments, pencil yellow for small highlights, tinted reagent liquids for the subject',
    texture: 'Chalk dust on slate, polished brass, translucent glass, matte paper and painted wood',
    note: 'Clean, academic, slightly worn. Glass and brass dominate the bench; green slate and wood dominate the classroom',
  },

  antiPatterns: [
    'Modern touchscreens and projectors (use chalkboards, analog gauges and paper)',
    'Hazard-movie lab clutter such as bubbling neon potions (keep reagents calm and legible)',
    'Opaque glassware (glass should read as clear with visible contents)',
    'Empty benches (always show an experiment in progress)',
    'Unlabeled apparatus (tag tubes and jars with small faceText)',
  ],

  defaultStyle: 'hatch',
};

registerDomain(domain);
export default domain;
