// Market / Shop domain vocabulary
// Source: Kövecses "exchange" and "commerce" metaphors + bazaar and shopfront visual tradition
// Highlights: exchange, value, supply and demand, inventory, pricing, competition, display

import { registerDomain } from './domain-core.mjs';

const domain = {
  name: 'market',
  label: 'Market & Shop',
  description: 'A market stall, shop counter, or bazaar where goods are displayed, priced, compared, and exchanged',
  highlights: 'exchange as transaction; value and pricing; supply and demand; inventory; competition; display',
  hides: 'long-term growth, craftsmanship, internal mechanism',
  aspects: ['exchange', 'transaction', 'value', 'price', 'cost', 'supply', 'demand', 'inventory',
            'catalog', 'competition', 'queue', 'request', 'service', 'provider', 'endpoint',
            'tradeoff', 'comparison', 'abstraction', 'display', 'selection', 'basket', 'checkout'],

  scenes: [
    'Market stall with goods on display, a balance scale and an awning',
    'Shop counter with cash register, shelves of stock and a service bell',
    'Bazaar street with multiple stalls, each a separate provider',
    'Auction block with a raised podium, gavel and queue of bidders',
    'Pawn shop with a glass display cabinet and a price-tagged counter',
    'Shopping basket beside a crate of goods and a tally board',
  ],

  parts: [
    {
      name: 'market-stall-frame',
      description: 'Stall structure — represents a service or endpoint offered to the public',
      kit: 'tube + slabOf',
      recipe: 'Four tube posts (r:1.2, h:34) at the corners. Slab counter (w:50, d:20, h:3) at waist height. Back board (h:14) between rear posts. Tone: mid (warm wood)',
      tone: 'mid',
    },
    {
      name: 'awning',
      description: 'Angled canopy — represents an abstraction layer or protection over what is sold',
      kit: 'slabOf',
      recipe: 'Angled slab (w:56, d:24, h:0.8) tilted about 15 degrees over the stall front, supported by two tube struts. Alternating red and canvas stripes via thin slabs. Tone: hi (market red accent)',
      tone: 'hi',
    },
    {
      name: 'shelf-unit',
      description: 'Shelving frame — represents an inventory or catalog of available features',
      kit: 'slabOf',
      recipe: 'Two side panels (h:36, d:10) and 3-4 horizontal shelf slabs (w:28, h:1.2) spaced 9 units apart. Goods sit on each shelf. Tone: mid (warm wood)',
      tone: 'mid',
    },
    {
      name: 'display-cabinet',
      description: 'Glass-fronted case — represents a curated catalog kept safe behind a barrier',
      kit: 'extrude + slabOf',
      recipe: 'Base box (w:24, d:12, h:12) with a thin top slab. Front glass panel as a translucent slab (h:10). Interior shelf slab. Tone: lo frame, hi glass',
      tone: 'lo',
    },

    {
      name: 'goods-stack',
      description: 'Stacked goods — represents available items or offerings on display',
      kit: 'extrude + lathe',
      recipe: 'Pile of 3-6 small slabs (w:6, d:4, h:2) offset by 1 unit, mixed with 1-2 lathe jars (r:2.5, h:5). Vary tone across the stack for a colorful display',
      tone: 'hi',
      variants: ['fruit pile (lathe spheres r:2)', 'bolt of cloth (rolled tube r:2, w:10)'],
    },
    {
      name: 'price-tag',
      description: 'Tiny tag on a dot — represents a cost or value metric attached to a good',
      kit: 'extrude + cylinder',
      recipe: 'Tiny slab (w:4, h:0.4, d:2.5) with a hole dot, hung from a short tube (r:0.3, h:4) stuck into a goods item. Face carries faceText with the price. Tone: lit (coin gold)',
      tone: 'lit',
    },
    {
      name: 'balance-scale',
      description: 'Two-pan scale — represents comparison, fairness, and tradeoff',
      kit: 'tube + lathe',
      recipe: 'Central post: tube (r:0.8, h:22) on a lathe base (r:6, h:1.5). Beam: tube (r:0.6, w:24) balanced across the top. Two lathe pans (shallow bowl, r:5, h:1.5) hung from the beam ends by thin tube chains (r:0.2). Tone: brass',
      tone: 'mid',
    },
    {
      name: 'cash-register',
      description: 'Till box — represents transaction processing',
      kit: 'extrude + cylinder',
      recipe: 'Box body (w:14, d:10, h:9) with a sloped top slab (h:3) angled toward the user. Key buttons: 3x4 grid of tiny cylinders (r:0.7, h:0.8) on the slope. Drawer slab at the base. Tone: brass body, lo keys',
      tone: 'mid',
    },
    {
      name: 'coin-stack',
      description: 'Stacked coins — represents payment, value held, or accumulated balance',
      kit: 'cylinder',
      recipe: 'Two or three stacks of 4-7 thin cylinders (r:2.2, h:0.6) each, stacked and offset slightly. Tone: lit (coin gold). Column heights vary to show balance',
      tone: 'lit',
    },
    {
      name: 'crate',
      description: 'Open-top wooden crate — represents bulk supply, stock in transit, or a shipment',
      kit: 'extrude',
      recipe: 'Hollow box (w:14, d:10, h:8) built from four walls (thickness 1) and an open top. Slat lines on the outside faces. Goods visible inside as small tops. Tone: mid (warm wood)',
      tone: 'mid',
    },

    {
      name: 'shopping-basket',
      description: 'Woven basket — represents a cart, collection, or user selection',
      kit: 'lathe + tube',
      recipe: 'Bowl: lathe profile (r:8 at rim tapering to r:5 base, h:7), hollow look via darker inner tone. Handle: tube arc (r:0.5) from rim to rim over the top. Weave lines as faint horizontal rings. Tone: warm mid',
      tone: 'mid',
    },
    {
      name: 'shopping-bag',
      description: 'Paper bag — represents a small completed purchase or a took-home selection',
      kit: 'extrude',
      recipe: 'Extruded trapezoid (base w:7, top w:9, d:5, h:10). Handle: thin tube arc (r:0.4) across the top. Tone: canvas (#e8dcc8) with a red stripe slab',
      tone: 'hi',
    },
    {
      name: 'service-bell',
      description: 'Small counter bell — represents a request signal or an alert that a customer is waiting',
      kit: 'lathe + cylinder',
      recipe: 'Dome: lathe profile (r:3.5 base, h:3.5 rounded top) on a thin flat base (r:4, h:0.8). Knob on top: tiny sphere (r:0.8). Tone: brass',
      tone: 'lit',
    },
    {
      name: 'queue-line',
      description: 'Queue of customers — represents a request queue or backlog',
      kit: 'cylinder + lathe',
      recipe: 'Row of 4-6 small figure stand-ins: cylinder body (r:1.2, h:5) with lathe head (r:1). Spaced 4 units apart along a stanchion rope (tube r:0.3). Tone: lo, with the front figure in mid',
      tone: 'lo',
    },
  ],

  materials: {
    palette: 'Canvas (#e8dcc8), warm wood (#8a6a40), brass (#b8944a), market red (#c83030), chalkboard (#2a3a2a), coin gold (#d4a840)',
    accent: 'Market red for awnings and sale tags, coin gold for prices and payment, brass for scale and register',
    texture: 'Wood grain on counters and crates, faint stripes on awnings, engraved lines on brass',
    note: 'Warm, busy, and well-lit. Coins and brass carry the shine; wood and canvas stay matte',
  },

  antiPatterns: [
    'Empty stalls with no goods (show stock, display, or catalog items)',
    'Sterile server-room racks (use shelves, crates, and counters instead)',
    'Glowing neon storefronts (keep to physical signage, a chalkboard, or a price tag)',
    'Uniform identical stalls (vary goods, awning stripes, and heights)',
    'Hidden transactions (the register, scale, or coins should be visible)',
  ],

  defaultStyle: 'copper-engraving',
};

registerDomain(domain);
export default domain;
