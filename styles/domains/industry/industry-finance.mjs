// Finance / Banking industry domain vocabulary
// Source: Kövecses "economic transaction" domain + banknote engraving and counting-house tradition
// Highlights: value, trust, accumulation, audit trails, balance, controlled access

import { registerDomain } from '../domain-core.mjs';

const domain = {
  name: 'industry-finance',
  label: 'Finance & Banking',
  description: 'A bank vault, trading desk, accounting desk, treasury or insurance office where value is stored, recorded, exchanged and audited',
  highlights: 'value as stored quantity; trust and security; double-entry balance; audit trails; accumulation; controlled access',
  hides: 'informality, creativity, ambiguity, anything free or unmetered',
  aspects: ['security', 'storage', 'encryption', 'audit', 'ledger', 'balance', 'transaction',
            'authorization', 'tenancy', 'accumulation', 'real-time', 'policy'],

  scenes: [
    'Bank vault with a round door and a wall of safe deposit boxes',
    'Trading desk with multiple screens, a ticker tape machine and a telephone bank',
    'Accounting desk with an open ledger, adding machine, pen and inkwell',
    'Treasury with coin stacks, bullion bars and currency bundles on a steel shelf',
    'Insurance office with filing cabinets, policy folders and a rubber stamp',
    'Bank counter with teller window, balance scale and wall clock',
  ],

  parts: [
    // --- Secure storage ---
    {
      name: 'vault-door',
      description: 'Round vault door — secure storage, encrypted data, the treasury boundary',
      kit: 'cylinder + tube + lathe',
      recipe: 'Thick disc (r:24, h:8) standing on its edge, with a concentric raised ring (r:18, h:1.5). Centre: combination dial (lathe r:5, h:2) with radialTicks. Handle: spoked wheel of 4-6 thin tubes (r:0.8) around a hub. Hinge: two heavy cylinders at one edge. Tone: mid (vault steel)',
      tone: 'mid',
    },
    {
      name: 'safe-deposit-wall',
      description: 'Wall of small numbered boxes — individual accounts, isolated tenants',
      kit: 'extrude + slabOf',
      recipe: 'Grid of 4x6 small slabs (w:8, h:5, d:3) with 0.6 gaps in a framed backing slab. Each face has a keyhole (tiny cylinder) and faceText number. Light one box as the active tenant, tone lit, door ajar',
      tone: 'mid',
    },
    {
      name: 'strongbox',
      description: 'Small thick-walled box with a lock — one isolated secret or protected record',
      kit: 'extrude',
      recipe: 'Box (w:14, h:9, d:9) with thick walls and a hinged lid slab. Front: brass lock plate (slab w:3, h:3) with keyhole. Two corner straps as thin slabs. Tone: lo',
      tone: 'lo',
    },

    // --- Records and computation ---
    {
      name: 'ledger-book',
      description: 'Open ledger — double-entry accounting, audit trail, immutable log',
      kit: 'slabOf + extrude',
      recipe: 'Two stacks of layered thin slabs (w:16, d:22, 6 layers of h:0.4) side by side, spine slab between. Left page: debit column lines, right page: credit column lines (thin grooves, tone faint). Cover slab beneath in dark mahogany with a brass corner',
      tone: 'hi',
    },
    {
      name: 'adding-machine',
      description: 'Adding machine — computation, aggregation, summing a stream',
      kit: 'extrude + cylinder',
      recipe: 'Sloped box (w:16, h:8, d:12). Top: grid of 4x5 small cylinder keys (r:0.8, h:0.8) as dots. Right side: crank arm (tube r:0.5). Back: paper roll (cylinder r:2.5, w:8) feeding a strip down the front',
      tone: 'mid',
    },
    {
      name: 'balance-scale',
      description: 'Beam balance — assets versus liabilities, credit versus debit, reconciliation',
      kit: 'tube + lathe',
      recipe: 'Central column (tube r:1, h:20) on a lathe base. Beam: tube (r:0.7, w:28) pivoting at the top. Two pans: shallow lathe bowls (r:7, h:2) hung by three thin tubes each. Tilt the beam slightly to show imbalance; level when reconciled',
      tone: 'mid',
    },
    {
      name: 'ticker-tape-machine',
      description: 'Ticker tape machine — real-time data stream, event log',
      kit: 'lathe + extrude',
      recipe: 'Glass dome (lathe r:6, h:10) over a lathe body on a turned stem and square base. Paper strip: long thin slab (w:2, h:0.15) curling out of the dome and draping in a loop to the floor. faceText digits on the strip. Flow animation along the strip',
      tone: 'hi',
    },
    {
      name: 'stock-ticker-board',
      description: 'Wall board with a line chart — market state, metrics over time',
      kit: 'extrude',
      recipe: 'Large slab (w:40, h:24, d:2) in dark tone with a thin frame. Face: polyline chart in gold with 3 gridlines and a lit last point. Column of small number slabs along the right edge',
      tone: 'lo',
    },

    // --- Value and ownership ---
    {
      name: 'coin-stack',
      description: 'Stacked coins — accumulated value, reserves',
      kit: 'cylinder',
      recipe: '5-9 thin cylinders (r:4, h:0.8) stacked, alternating gold, brass and silver tones, slightly offset. Group of 3 stacks at different heights. Top coin lit. Reeded edge as fine vertical ticks',
      tone: 'lit',
      variants: ['tall-stack (12 coins)', 'toppled-stack', 'bullion-bar (trapezoid slab w:12, h:3, d:5)'],
    },
    {
      name: 'currency-bundle',
      description: 'Banded stack of notes — liquid cash, a batch of value units',
      kit: 'slabOf',
      recipe: 'Stack of 10-14 thin slabs (w:14, d:7, h:0.3) in bond paper tone, slight stagger. A band slab (w:3, d:7.2, h:3.6) wraps the middle in banker green with faceText amount. Engraved border on the top note',
      tone: 'hi',
    },
    {
      name: 'stock-certificate',
      description: 'Engraved certificate — ownership, tokens, shares',
      kit: 'extrude',
      recipe: 'Thin slab (w:20, d:14, h:0.3) in bond paper tone, leaning or pinned to a frame. Ornate double border, central seal (cylinder r:2.5, h:0.4, gold), faceText title and share count. Ribbon as a small tube dangling from the seal',
      tone: 'hi',
    },
    {
      name: 'cheque',
      description: 'Signed cheque — authorization, signed transaction',
      kit: 'extrude',
      recipe: 'Thin slab (w:18, d:8, h:0.2) in bond paper tone with faint security-pattern lines. faceText payee and amount, a signature squiggle as a thin tube path, perforated edge as a row of tiny holes',
      tone: 'hi',
    },
    {
      name: 'piggy-bank',
      description: 'Piggy bank — savings, budget allocation',
      kit: 'lathe + tube',
      recipe: 'Body: lathe ovoid (r:8, h:10), flattened sideways. Four short stub cylinders (r:1.5, h:3) as legs, ear wedges, snout cylinder (r:2, h:1.5), curled tube tail. Coin slot: thin groove on the back. One coin hovering above, lit',
      tone: 'mid',
    },

    // --- Service interface and control ---
    {
      name: 'bank-counter',
      description: 'Counter with teller window — service interface, API gateway',
      kit: 'extrude + slabOf',
      recipe: 'Long marble slab top (w:60, d:10, h:3) on a panelled mahogany base. Behind it a screen of vertical balusters (thin tubes r:0.5, h:20) with a cut opening (w:12, h:8) as the teller window. A small slot tray at counter level passes items through',
      tone: 'mid',
    },
    {
      name: 'bank-clock',
      description: 'Wall clock — time, settlement deadlines, scheduling',
      kit: 'cylinder + tube',
      recipe: 'Round face (r:9, h:2) with a thick brass bezel ring and radialTicks for 12 hours. Two hands as thin tubes from the centre, one longer. Hung by a short bracket. Roman numerals as faceText optional',
      tone: 'hi',
    },
    {
      name: 'pen-and-inkwell',
      description: 'Pen in inkwell — signing, writing an entry, commit',
      kit: 'lathe + tube',
      recipe: 'Inkwell: lathe pot (r:4, h:5) with a narrow collar and lid ring. Pen: tube (r:0.4, h:16) leaning out at an angle with a tiny tapered nib. Ink drop on the blotter, tone lo',
      tone: 'lo',
    },
    {
      name: 'rubber-stamp',
      description: 'Rubber stamp — approval, validation, a seal on a record',
      kit: 'cylinder + lathe',
      recipe: 'Turned wooden handle (lathe r:2, h:7) on a flat base block (slab w:7, d:4, h:1). Next to an ink pad slab. A stamped impression on a nearby paper: faceText APPROVED in a rectangular border',
      tone: 'mid',
    },
    {
      name: 'interest-rate-gauge',
      description: 'Rate dial — control parameter, policy knob',
      kit: 'cylinder + tube',
      recipe: 'Cylinder face (r:10, h:2) in bond paper tone with a bezel ring. radialTicks over a 240-degree arc, major ticks every 5 units, faceText low/high labels. Pointer: thin tube from the hub to the rim, lit tip. Mounted on a small plinth',
      tone: 'mid',
    },
  ],

  materials: {
    palette: 'Marble white (#e8e4e0), banker green (#1a4a2a), gold (#c8a830), dark mahogany (#3a1a0a), brass (#b8944a), bond paper (#f4f0e8), vault steel (#6a7078)',
    accent: 'Gold for coins and active values, banker green for paper and ledger covers, brass for fittings',
    texture: 'Fine engraved crosshatch on notes and certificates, wood grain on mahogany, brushed lines on vault steel, polished marble',
    note: 'Heavy, ordered and sombre. Every object is solid and weighted; gold is the only bright thing and marks value in motion',
  },

  antiPatterns: [
    'Cartoonish dollar signs or cash raining down (use engraved coins and banded bundles instead)',
    'Glass-and-neon fintech app look (this is marble, mahogany and steel)',
    'Flimsy or hollow-looking containers (vaults and strongboxes need thick walls)',
    'Gold on everything (reserve gold for value and the lit accent)',
    'Chaotic stacks (money is neatly counted, aligned and banded)',
    'Real currency designs or real bank logos',
  ],

  defaultStyle: 'copper-engraving',
};

registerDomain(domain);
export default domain;
