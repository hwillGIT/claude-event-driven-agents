// Legal / Compliance industry domain vocabulary
// Source: Kövecses "institution and authority" domain + copperplate legal engraving and courthouse tradition
// Highlights: justice and balance, binding agreements, governance, evidence, authorization, time limits

import { registerDomain } from '../domain-core.mjs';

const domain = {
  name: 'industry-legal',
  label: 'Legal & Compliance',
  description: 'A courtroom, law office, evidence room or compliance review desk where contracts are drafted, rules are applied, evidence is held and access is granted',
  highlights: 'justice as balance; binding agreements; governance and authority; evidence and record keeping; certification; controlled access; time limits',
  hides: 'informality, speed for its own sake, improvisation, anything unrecorded or unsigned',
  aspects: ['justice', 'contract', 'compliance', 'governance', 'regulation', 'permission', 'authorization',
            'evidence', 'certification', 'obligation', 'precedent', 'jurisdiction', 'deadline'],

  scenes: [
    'Courtroom with a raised judge\'s bench, witness stand and a rail separating the gallery',
    'Law office desk with stacked law books, an open contract and a brass lamp',
    'Evidence room with shelves of labeled boxes and a sealed bag on a table',
    'Compliance review desk with a checklist, a stamped file and a filing cabinet beside it',
    'Notary station with a seal press, a signed document and a ribbon-tied scroll',
    'Records archive with a row of case folders on a rolling shelf',
  ],

  parts: [
    // --- Justice and authority ---
    {
      name: 'scales-of-justice',
      description: 'Scales of justice — balance, fairness, weighing evidence against a standard',
      kit: 'tube + lathe',
      recipe: 'Central post (tube r:1, h:22) on a lathe base. Beam: tube (r:0.7, w:26) pivoting at the top with a small lathe knob at each end. Two pans: shallow lathe bowls (r:6, h:1.5) hung by three thin chain tubes each. Level beam when the subject is balance; tilt only to show a ruling',
      tone: 'mid',
    },
    {
      name: 'gavel',
      description: 'Judge\'s gavel — a ruling, a final decision, order in the room',
      kit: 'lathe + tube',
      recipe: 'Head: lathe cylinder (r:2.5, h:5) with rounded ends. Handle: tube (r:0.9, h:12) joined at a slight angle. Sits on a slab block. Tone: mid (dark wood); the head may carry a brass band',
      tone: 'mid',
    },
    {
      name: 'gavel-block',
      description: 'Sounding block — the surface where a ruling lands',
      kit: 'extrude',
      recipe: 'Small slab (w:10, d:7, h:2.5) with a shallow recessed top and a brass corner plate. Base of the gavel scene. Tone: lo',
      tone: 'lo',
    },
    {
      name: 'judges-bench',
      description: 'Raised bench with a front panel — authority, the seat of decision',
      kit: 'extrude + slabOf',
      recipe: 'Raised slab platform (w:50, d:14, h:9) on two step slabs. Front panel: framed slab with 4 vertical fluting grooves. Top rail as a thin slab, leather inset (tone lo). Tone: mid (dark wood)',
      tone: 'mid',
    },
    {
      name: 'witness-stand',
      description: 'Witness stand — testimony, statements under oath, a raised platform for a person of record',
      kit: 'extrude + tube',
      recipe: 'Slab platform (w:16, d:12, h:2) on a plinth. Three-sided rail: tubes (r:0.5, h:9) with a flat top rail slab. A small microphone as a tube and cylinder. Tone: mid',
      tone: 'mid',
    },

    // --- Records and agreements ---
    {
      name: 'law-book-stack',
      description: 'Stack of bound law books — statutes, precedent, the body of rules',
      kit: 'slabOf',
      recipe: 'Four to six slabs of varying width (w:14-18, d:10, h:2-3) stacked and slightly offset. Spines in leather (tone lo), green and dark wood. Gold-tone title strip (faceText) on the top book. Tone: mid',
      tone: 'mid',
    },
    {
      name: 'contract-scroll',
      description: 'Contract scroll — a written agreement, terms laid out for signature',
      kit: 'lathe + slabOf',
      recipe: 'Lathe cylinder rolls (r:2, h:16) at each end, with a flat parchment slab (w:14, d:18, h:0.3) unfurled between. Faint ruled lines as thin grooves. Ribbon tie as a small tube. Tone: hi (parchment)',
      tone: 'hi',
    },
    {
      name: 'filing-cabinet',
      description: 'Filing cabinet — records held in order, retention, the archive of agreements',
      kit: 'extrude',
      recipe: 'Box (w:14, h:30, d:18) with 4 drawer slabs stacked on the front, each with a brass pull (tube r:0.4) and a label slab (faceText). Top drawer slightly open. Tone: lo (steel grey)',
      tone: 'lo',
    },
    {
      name: 'case-folder',
      description: 'Case folder — one matter, one file, grouped documents for a single case',
      kit: 'extrude',
      recipe: 'Two to three thin colored slabs (w:12, d:9, h:0.3) fanned out at slight angles. Each has a tab label slab at the top edge with faceText. Tone: hi for the active folder, lo for the rest',
      tone: 'hi',
    },
    {
      name: 'evidence-box',
      description: 'Labeled evidence box — held material, chain of custody, sealed record',
      kit: 'extrude',
      recipe: 'Box (w:12, h:8, d:9) with a lid slab slightly ajar. Front label slab (w:6, h:3) with faceText case number. Red-tape seal as a thin tube across the lid. Tone: mid (cardboard)',
      tone: 'mid',
    },

    // --- Binding, certification and access ---
    {
      name: 'seal-stamp',
      description: 'Notary seal or stamp — certification, authentication, an official mark',
      kit: 'cylinder + lathe',
      recipe: 'Handle: lathe knob (r:2, h:5) on a short cylinder shank (r:1.2, h:3). Base: flat cylinder face (r:3, h:0.8) in brass. Stamped impression on a nearby paper: a ring with faceText CERTIFIED. Tone: mid',
      tone: 'mid',
    },
    {
      name: 'padlock',
      description: 'Padlock — access control, restricted entry, a permission that must be unlocked',
      kit: 'lathe + tube',
      recipe: 'Body: lathe rounded rectangle (w:10, h:9, d:5) in brass. Shackle: tube arc (r:0.8) rising from the top of the body and entering two small holes. Keyhole as a tiny dark cylinder. Tone: hi (brass); the lit accent when access is granted',
      tone: 'hi',
    },
    {
      name: 'chain-link',
      description: 'Chain of links — a binding agreement, obligation, a sequence tied together',
      kit: 'tube',
      recipe: 'Five to seven oval tube loops (r:0.6, loop 5x3), each interlocking with the next by 90 degrees. Alternate links in brass and dark steel. Attached at one end to the padlock or the scales pan',
      tone: 'mid',
    },
    {
      name: 'hourglass',
      description: 'Hourglass — statute of limitations, a deadline running out, a time-bound window',
      kit: 'lathe + tube',
      recipe: 'Two lathe cones (top and bottom, r:4 to r:1 at the neck, h:8 each) joined at a narrow neck. Frame: four tube posts (r:0.5, h:20) with top and bottom brass caps. Sand as a small lathe mound in the bottom bulb. Tone: hi; the lit accent when the deadline is near',
      tone: 'hi',
    },
    {
      name: 'quill-pen',
      description: 'Quill pen — signing, drafting a clause, the act of writing into the record',
      kit: 'tube',
      recipe: 'Shaft: tube (r:0.4, h:16) leaning at an angle. Feather: a thin curved extruded vane (w:4, h:0.2) along the top third, tapered to a point. Nib: tiny tapered tube tip. Ink pot beside it as a short lathe cylinder. Tone: hi (cream feather), lo (ink)',
      tone: 'hi',
    },
  ],

  materials: {
    palette: 'Dark wood (#2a1a0a), parchment (#f0e4c8), leather (#5a3a1a), brass (#b8944a), ink black (#0a0a0a), legal green (#1a3a2a)',
    accent: 'Brass for fittings and the lit accent, parchment for documents and the active record, legal green for book spines and the approved state',
    texture: 'Fine engraved hatching on parchment and seals, wood grain on the bench and cabinets, tooled lines on leather spines, smooth polished brass',
    note: 'Formal, weighted and ordered. Every object is squared, dignified and solid; brass is the only bright material and marks an active decision or granted access',
  },

  antiPatterns: [
    'Cartoonish judges or gavels hitting bells with stars around them (keep it formal and engraved)',
    'Modern legal-tech dashboard look (this is wood, parchment and brass, not glass and flat UI)',
    'Hollow or flimsy books and folders (they should read as bound and weighty)',
    'Brass on everything (reserve it for fittings, the seal, and the lit accent)',
    'Disordered papers and scattered files (records are squared, labeled and filed)',
    'Real court seals, government crests or identifiable courthouse logos',
  ],

  defaultStyle: 'copper-engraving',
};

registerDomain(domain);
export default domain;
