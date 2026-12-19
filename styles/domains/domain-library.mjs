// Library / Archive domain vocabulary
// Source: Kövecses "knowledge as books/containers" domain + library and archival illustration tradition
// Highlights: organization, cataloging, search, retrieval, hierarchy, curation

import { registerDomain } from './domain-core.mjs';

const domain = {
  name: 'library',
  label: 'Library & Archive',
  description: 'A reading room, card catalog, or archive vault where knowledge is organized, indexed, and retrieved',
  highlights: 'organization and classification; search and retrieval; hierarchy of access; curation and preservation; units of knowledge',
  hides: 'speed, real-time flow, volatility, noise',
  aspects: ['organization', 'cataloging', 'search', 'knowledge', 'retrieval', 'hierarchy',
            'curation', 'indexing', 'authentication', 'storage', 'backlog', 'reference'],

  scenes: [
    'Reading room with a long desk, green-shaded lamp and tall bookshelves',
    'Card catalog cabinet with several drawers pulled open and cards fanned out',
    'Librarian\'s desk with a stamp pad, stamp, lamp and a stack of returns',
    'Archive vault with labeled filing boxes on steel-free wooden racks',
    'Map table with rolled documents, a globe and a magnifying glass',
    'Study carrel with open books, loose notes, an inkwell and a quill',
    'Rolling-ladder aisle between two tall stacks, one book half pulled out',
    'Manuscript room with scrolls, a bookmark ribbon and a wall clock',
  ],

  parts: [
    // --- Storage and structure ---
    {
      name: 'bookshelf',
      description: 'Tall shelving unit — a database, collection, or storage tier',
      kit: 'slabOf',
      recipe: 'Frame of two side slabs (w:3, d:14, h:60) and 4 shelf slabs (w:44, d:14, h:2) with a thin back panel. Fill each shelf with 8-14 book-slabs of varied height. Leave one shelf partly empty',
      tone: 'lo',
      variants: ['low-shelf (h:30, two shelves)', 'corner-shelf (two units at 90 degrees)'],
    },
    {
      name: 'book',
      description: 'A single volume — a data record, document, or unit of knowledge',
      kit: 'slabOf',
      recipe: 'Thin slab (w:3, d:10, h:16, r:0.4) standing, or lying flat (w:10, d:16, h:3). Spine band in red binding or leather with two faint gold ticks. Page edge: lighter inset on the open side. Open book: two angled slabs meeting at a spine',
      tone: 'mid',
      variants: ['open-book (two page slabs, faceText lines)', 'leaning-book', 'stack-of-three'],
    },
    {
      name: 'card-catalog',
      description: 'Cabinet of small drawers — the index and search system',
      kit: 'extrude + slabOf',
      recipe: 'Box (w:40, d:20, h:30). Front grid of 4x6 drawer slabs (w:8, d:1, h:4) each with a brass pull (tiny cylinder) and a label plate. Pull two drawers out 6 units, with a row of thin card slabs visible inside',
      tone: 'lo',
    },
    {
      name: 'filing-cabinet',
      description: 'Drawered cabinet — structured storage, a schema',
      kit: 'extrude + slabOf',
      recipe: 'Box (w:18, d:24, h:40). Three drawer fronts (slabs, h:12) with brass handle tubes and label slots. One drawer slightly open with folder tabs visible',
      tone: 'lo',
    },
    {
      name: 'filing-box',
      description: 'Small open-top archive box — a bucket of related records, a partition',
      kit: 'slabOf',
      recipe: 'Four wall slabs (h:12, thickness 1) around a floor slab (w:14, d:20). Front label slab with faceText. Folder tabs and parchment edges peeking above the rim',
      tone: 'mid',
      variants: ['lidded-box (extra lid slab, offset)', 'box-stack (three boxes, staggered)'],
    },
    {
      name: 'ladder',
      description: 'Library ladder — access to higher levels, privilege escalation',
      kit: 'tube + slabOf',
      recipe: 'Two parallel tubes (r:0.8, h:50) tilted against the shelf, 6 rung slabs (w:10, d:1.2, h:1) evenly spaced. Brass hook tubes at the top rail. Optional rail track along the shelf top',
      tone: 'mid',
    },
    // --- Workspace and furniture ---
    {
      name: 'desk',
      description: 'Reading or writing desk — a workspace where processing happens',
      kit: 'slabOf',
      recipe: 'Top slab (w:60, d:30, h:3, r:1) on four leg slabs (w:3, d:3, h:22) with a stretcher between them. Green desk cloth inset slab (w:44, d:22, h:0.4) on top. Optional drawer slab under one side',
      tone: 'mid',
    },
    {
      name: 'reading-lamp',
      description: 'Green-shaded desk lamp — focus, attention, the lit accent for the subject',
      kit: 'tube + lathe',
      recipe: 'Base: lathe disc (r:5, h:1.5) in brass. Arm: two tubes (r:0.6) with an elbow joint knuckle. Shade: lathe cone (r:6 at rim, r:2 at top, h:5) in green. Warm WebGL pool of light on the desk',
      tone: 'hi',
    },
    {
      name: 'stack-of-papers',
      description: 'Layered sheets — a queue or backlog waiting to be processed',
      kit: 'slabOf',
      recipe: '8-14 very thin slabs (w:18, d:24, h:0.5) each nudged 0.3-1.0 units off-center for a loose, uneven stack. Top sheet with faceText lines. Optional ink-blue clip as a small slab',
      tone: 'hi',
      variants: ['tall-backlog (20+ sheets)', 'in-and-out-trays (two stacks on shallow slabs)'],
    },
    {
      name: 'map-table',
      description: 'Wide flat table for large documents — overview, cross-referencing',
      kit: 'slabOf',
      recipe: 'Top slab (w:70, d:44, h:3) on four thick legs (h:20) with a low shelf slab. A flat parchment slab (w:50, d:34, h:0.3) with plan-outline coastlines and grid lineSvg',
      tone: 'mid',
    },
    // --- Tools and instruments ---
    {
      name: 'magnifying-glass',
      description: 'Lens on a handle — close inspection, search, query refinement',
      kit: 'lathe + tube',
      recipe: 'Ring: lathe torus (r:5, tube r:0.6) in brass. Lens: faint lighter disc inside. Handle: tube (r:0.8, h:9) from the ring at 45 degrees. Resting on a document',
      tone: 'hi',
    },
    {
      name: 'inkwell',
      description: 'Small ink pot — the source of new records and annotations',
      kit: 'lathe',
      recipe: 'Profile: squat pot (r:3 base, r:3.2 belly, r:1.8 neck, h:4) in dark glass or brass. Ink disc visible in the neck, ink blue. Optional lid disc offset beside it',
      tone: 'mid',
    },
    {
      name: 'quill',
      description: 'Feather pen — writing, editing, adding to the record',
      kit: 'tube',
      recipe: 'Thin tube (r:0.3, h:18) resting at an angle in the inkwell or flat on the desk. Feather vane: very thin elongated slab along the upper half, parchment-light. Nib tip dark blue',
      tone: 'hi',
    },
    {
      name: 'bookmark',
      description: 'Ribbon marker — a pointer, reference, or saved state',
      kit: 'slabOf',
      recipe: 'Very thin slab (w:1.2, d:0.2, h:14) in red, hanging from between book pages with a notched V end (two small triangle plan cuts). Tassel: tiny cylinder at the top',
      tone: 'mid',
    },
    {
      name: 'stamp-pad',
      description: 'Ink pad with a stamp — authentication, approval, certification',
      kit: 'slabOf + lathe',
      recipe: 'Pad: slab (w:10, d:7, h:1.5) with an inset ink-blue top. Stamp: lathe handle (r:1.5, h:5) over a small disc head (r:2.5, h:1) in leather and brass. Stamped mark: circle ring and tick on a nearby sheet',
      tone: 'mid',
    },
    {
      name: 'scroll',
      description: 'Rolled manuscript — an old or compressed record, unfurled on demand',
      kit: 'lathe + slabOf',
      recipe: 'Rolled end: lathe cylinder (r:2, h:16) in parchment with end caps. Unfurled part: thin slab (w:16, d:14, h:0.2) sloping down from the roll with faceText lines. Ribbon tie: small red slab',
      tone: 'hi',
    },
    {
      name: 'globe',
      description: 'Globe on a stand — the world as a reference system, global scope',
      kit: 'lathe',
      recipe: 'Sphere: lathe profile (r:7) tilted 20 degrees in a brass meridian ring (torus r:7.5). Stand: tube column (r:0.8, h:8) and a disc foot (r:4, h:1). Continents as plan outlines on the sphere',
      tone: 'mid',
    },
    {
      name: 'wall-clock',
      description: 'Round wall or desk clock — closing time, deadlines, scheduled retrieval',
      kit: 'cylinder + radialTicks',
      recipe: 'Body: cylinder (r:7, h:2) in dark wood with a brass bezel ring. Face: parchment disc with radialTicks (12 hour marks) and two pointer lines. The lit accent when time is the subject',
      tone: 'hi',
    },
  ],

  materials: {
    palette: 'Quiet and bookish: dark wood (#3a2a1a), parchment (#f0e4c8), leather (#6a4a2a), brass (#b8944a), ink blue (#1a2a4a), red binding (#8a2020), green desk cloth (#2a4a2a)',
    accent: 'Brass for hardware and lamps, red binding for the subject book, parchment for the paper',
    texture: 'Wood grain on shelves and desks, cracked leather on spines, matte paper, polished brass',
    note: 'Dim, warm, and ordered. Wood and paper dominate; one lamp pool lights the subject. Spines vary in height and color but sit in clear rows',
  },

  antiPatterns: [
    'Screens, monitors, or glowing digital displays (use cards, ledgers, and stamps)',
    'Chaotic piles with no visible order (disorder undermines the cataloging idea)',
    'Modern open-plan office furniture or plastic shelving',
    'Uniform identical books (vary height, thickness and binding color)',
    'Empty shelves everywhere (show a full collection with one meaningful gap)',
  ],

  defaultStyle: 'copper-engraving',
};

registerDomain(domain);
export default domain;
