// Healthcare / Medical industry domain vocabulary
// Source: clinical care iconography + medical illustration tradition
// Highlights: diagnosis, treatment, monitoring, triage, patient care

import { registerDomain } from '../domain-core.mjs';

const domain = {
  name: 'industry-healthcare',
  label: 'Healthcare & Medical',
  description: 'A hospital ward, pharmacy counter, triage station or lab bench where conditions are monitored, diagnosed, treated and recorded',
  highlights: 'monitoring and diagnosis; treatment and remedy; triage and priority; vital signs; care and accessibility',
  hides: 'cost, raw throughput, anything unrelated to condition and care',
  aspects: ['monitoring', 'diagnosis', 'treatment', 'triage', 'severity', 'recovery',
            'emergency', 'prevention', 'records', 'accessibility', 'vitals', 'validation'],

  scenes: [
    'Hospital ward with bed, heart monitor and IV drip',
    'Pharmacy counter with pill shelves, bottles and a dispensing tray',
    'Triage station with colored priority tags and a waiting row',
    'Medical lab with microscope, beakers and sample racks',
    "Doctor's desk with patient chart, stethoscope and thermometer",
    'Emergency bay with gurney, first aid kit and syringe tray',
    'Waiting room with chairs, a queue clipboard and a wheelchair',
  ],

  parts: [
    // --- Care furniture ---
    {
      name: 'hospital-bed',
      description: 'Patient bed — the subject under care; represents a system or service being looked after',
      kit: 'slabOf + tube',
      recipe: 'Mattress slab (w:60, d:28, h:5) on a slab frame (h:3) held by 4 tube legs (r:1.2, h:16). Side rails: 2 tubes (r:0.6) along each long edge on short posts. Raised head-end slab at a slight angle. Tone: mid frame, hi mattress',
      tone: 'mid',
    },
    {
      name: 'gurney',
      description: 'Wheeled stretcher — represents transport, handoff, or moving something urgently',
      kit: 'slabOf + tube + lathe',
      recipe: 'Slab top (w:56, d:20, h:3) on a tube X-frame (r:1) over 4 small lathe wheels (r:2.5, h:1.5). Tube push handle at one end. Tone: mid',
      tone: 'mid',
    },
    {
      name: 'wheelchair',
      description: 'Wheelchair — accessibility; accommodating limits so everyone can use the system',
      kit: 'tube + slabOf + lathe',
      recipe: 'Tube frame (r:0.7): two side loops joined by cross-bars. Slab seat (w:14, d:14, h:1) and slab backrest (h:16). Two large lathe wheels (r:9, h:1, with hub ring) and two small front casters (r:2.5). Tone: mid, wheels lo',
      tone: 'mid',
    },
    {
      name: 'medicine-cabinet',
      description: 'Wall cabinet with shelves — represents a stocked set of remedies or a known toolbox',
      kit: 'extrude + slabOf',
      recipe: 'Open box (w:30, d:10, h:36) with 3 internal slab shelves (h:1) and a thin door slab hinged open at the side. Bottles and boxes stand on the shelves. Tone: hi (clinical white)',
      tone: 'hi',
    },

    // --- Monitoring and diagnostics ---
    {
      name: 'heart-monitor',
      description: 'Bedside monitor — real-time health and uptime; the lit accent of most scenes',
      kit: 'slabOf + tube + line',
      recipe: 'Small slab screen (w:16, d:2, h:11) on a tube stand (r:1, h:30) with a lathe base disc. Screen face shows a green line waveform (ECG: flat run, sharp spike, flat run) with faceText for the BPM value. Tone: lit waveform on lo screen',
      tone: 'lit',
    },
    {
      name: 'stethoscope',
      description: 'Stethoscope — listening, diagnostics, probing a system for signs of trouble',
      kit: 'tube + lathe',
      recipe: 'Y-shaped tube (r:0.6): two earpiece branches ending in tiny lathe tips (r:0.9), merging into one long drooping tube that ends in a lathe chest piece (disc r:4, h:1.5 with a raised ring). Tone: lo tubing, hi chest piece',
      tone: 'mid',
    },
    {
      name: 'blood-pressure-cuff',
      description: 'Pressure cuff — measuring load; stress testing a limb or a system',
      kit: 'slabOf + lathe + tube',
      recipe: 'Slab wrap (w:14, h:6, d:0.6) curved around a lathe cylinder (r:4, h:8) as the arm. Tube (r:0.5) runs to a squeeze bulb (lathe ovoid r:2) and a small round gauge disc (r:3) with a needle. Tone: mid cuff',
      tone: 'mid',
    },
    {
      name: 'thermometer',
      description: 'Clinical thermometer — a single reading of temperature; a quick health check',
      kit: 'tube + lathe',
      recipe: 'Thin tube (r:0.5, h:14) with a lathe bulb (r:1.2) at one end filled with vital red. Tick marks along the side as faint short lines. Tone: hi glass, lit red fill',
      tone: 'hi',
    },
    {
      name: 'lab-beaker',
      description: 'Laboratory beaker — samples, experiments, test output being prepared',
      kit: 'lathe',
      recipe: 'Lathe profile: straight cylindrical wall (r:5, h:12) with a flared rim and a small pour spout notch at one point. Liquid level as an inset disc at 60% height. Graduation ticks on the side. Tone: hi glass, mid liquid',
      tone: 'hi',
    },

    // --- Treatment ---
    {
      name: 'pill-bottle',
      description: 'Pill bottle — treatment, remedy, a patch or fix being prescribed',
      kit: 'lathe',
      recipe: 'Lathe cylinder (r:3.5, h:9) with a shoulder step, topped by a wider cap (r:3.8, h:2.5) with ridged edge. A label band wraps the body with faceText. Tone: mid amber body, hi cap',
      tone: 'mid',
    },
    {
      name: 'syringe',
      description: 'Syringe — injection; a targeted intervention delivered precisely',
      kit: 'tube + lathe',
      recipe: 'Barrel: tube (r:1.4, h:12) with a finger flange slab at the back. Plunger: thin cylinder (r:0.6, h:8) ending in a thumb disc (r:1.6). Needle: very thin tube (r:0.2, h:5) from a small lathe hub at the front. Tone: hi barrel, lit fluid',
      tone: 'hi',
    },
    {
      name: 'bandage-roll',
      description: 'Bandage roll — a temporary fix or patch applied over damage',
      kit: 'lathe',
      recipe: 'Lathe cylinder (r:3, h:5) with a hollow core, loose tail unrolling as a thin slab strip (w:5, h:0.2) trailing across the surface. Tone: hi (bandage cream)',
      tone: 'hi',
    },
    {
      name: 'iv-drip-bag',
      description: 'IV drip — continuous slow delivery; steady flow of a resource into a system',
      kit: 'lathe + tube',
      recipe: 'Lathe bag (teardrop profile r:5 at belly, h:12) hung from a hook on a tube pole (r:0.8, h:44) with a lathe base. Drip chamber: small lathe cylinder under the bag. Line: tube (r:0.3) curving to the bed, flow animation along it. Tone: hi bag, lit drops',
      tone: 'hi',
    },
    {
      name: 'first-aid-kit',
      description: 'First aid kit — emergency response and incident handling',
      kit: 'extrude + slabOf',
      recipe: 'Small box (w:16, d:10, h:10) with a lid slab and a latch tab. A cross on the front: two crossing thin slabs in vital red. Handle: short tube arc on top. Tone: hi box, lit red cross',
      tone: 'hi',
    },

    // --- Records and classification ---
    {
      name: 'clipboard',
      description: 'Clipboard with chart — patient record, status sheet, a dashboard on paper',
      kit: 'slabOf + extrude',
      recipe: 'Backing slab (w:12, d:16, h:0.8) with a metal clip slab at the top and a paper slab (h:0.2) on the face carrying faceText rows and green check marks. A pen: thin tube (r:0.3, h:8) tucked beside it. Tone: mid board, hi paper',
      tone: 'mid',
    },
    {
      name: 'triage-tag',
      description: 'Triage tag — priority classification and severity',
      kit: 'slabOf',
      recipe: 'Tiny slab (w:5, d:8, h:0.3) with a punched hole and a short string tube. Colored by severity: vital red (critical), cream (delayed), chart green (minor). Rows of tags sit on a tray or hang from a bed rail. Tone: lit',
      tone: 'lit',
    },
    {
      name: 'lab-results-sheet',
      description: 'Lab results printout — test output and validation report',
      kit: 'slabOf',
      recipe: 'Paper slab (w:12, d:16, h:0.2) with faceText rows of values; out-of-range rows underlined in vital red, passing rows ticked in chart green. Tone: hi',
      tone: 'hi',
    },
    {
      name: 'waiting-room-chair',
      description: 'Waiting room chair — queue and pending state',
      kit: 'slabOf + tube',
      recipe: 'Seat slab (w:10, d:10, h:1) and backrest slab (h:10) on 4 tube legs (r:0.6, h:8). Place 3-6 in a row, spaced 2 units apart; occupied chairs get a small ovoid head. Tone: lo',
      tone: 'lo',
    },
  ],

  materials: {
    palette: 'Clinical white (#f4f4f0), scrub blue (#4a8aaa), vital red (#d04040), chart green (#40a060), bandage cream (#e8dcc8), stainless (#a0a8b0)',
    accent: 'Vital red for urgency and the cross; chart green for healthy or passing values; scrub blue for calm structure',
    texture: 'Smooth matte plastic and enamel; faint brushed lines on stainless; fine ruled lines on paper charts',
    note: 'Everything is clean and bright with crisp edges. Red is reserved for urgency, so use it sparingly',
  },

  antiPatterns: [
    'Gore, blood, or realistic anatomy (keep it clinical and symbolic)',
    'Dark, grimy surfaces (this is a clean care environment)',
    'Red used everywhere (reserve it for urgency and the cross)',
    'Warm wood or rustic textures (use white enamel and stainless instead)',
    'Cluttered scenes (a ward is orderly; each tool has its place)',
  ],

  defaultStyle: 'pastel',
};

registerDomain(domain);
export default domain;
