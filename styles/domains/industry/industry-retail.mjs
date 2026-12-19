// Retail / Ecommerce industry domain vocabulary
// Source: Kövecses "commerce / exchange" domain + store-display and warehouse-logistics visual tradition
// Highlights: flow of goods, choice and display, stock levels, fulfillment flow, the customer journey

import { registerDomain } from '../domain-core.mjs';

const domain = {
  name: 'industry-retail',
  label: 'Retail & Ecommerce',
  description: 'A store floor, storefront window, warehouse or fulfillment center where goods are displayed, bought, stocked, picked, packed and shipped',
  highlights: 'goods in motion; display and choice; stock levels as quantity; fulfillment flow; the customer journey from shelf to door',
  hides: 'handmade rarity, slow deliberation, one-off bespoke craft',
  aspects: ['shopping', 'retail', 'inventory', 'stock', 'customer', 'checkout', 'supply chain', 'fulfillment',
            'shipping', 'logistics', 'merchandising', 'catalog', 'order', 'loyalty', 'promotion', 'sorting', 'picking', 'packing'],

  scenes: [
    'Store floor with shelves of products, a basket on wheels and a checkout counter',
    'Warehouse with tall racks and pick-and-pack stations',
    'Storefront window display with a mannequin, gift boxes and a store sign',
    'Fulfillment center with a sorting conveyor, parcel bins and labelled packages',
  ],

  parts: [
    {
      name: 'shopping-cart',
      description: 'Shopping cart — a customer collecting items before purchase; the unit of intent',
      kit: 'tube + extrude + lathe',
      recipe: 'Basket: slab (w:22, d:14, h:9) open top, built from thin slab walls, tapered via a trapezoid plan. Frame: tube handle (r:0.8) rising from the rear, two side rails. Wheels: 4 lathe discs (r:2, h:1) on short tube stubs. Tone: mid (soft grey wire-look)',
      tone: 'mid',
    },
    {
      name: 'checkout-counter',
      description: 'Checkout counter — the point of payment where a sale closes',
      kit: 'extrude + slabOf + cylinder',
      recipe: 'Long slab top (w:40, d:9, h:2.5) on a slab base panel. Small box register (w:8, d:6, h:5) on the top with a slanted slab display. Tube scanner arm (r:0.7) rising from the counter edge. Conveyor lip as a thin slab strip. Tone: mid',
      tone: 'mid',
    },
    {
      name: 'product-shelf',
      description: 'Display shelf — products on view, the core of the store floor',
      kit: 'extrude + slabOf',
      recipe: 'Frame: two upright slabs (w:1.5, h:40, d:12) with 3-4 horizontal shelf slabs (w:30, d:12, h:0.8) between them. Shelf back as a thin slab. Products: rows of small coloured slabs (w:3-5, h:4-7, d:3) grouped by colour, faced forward. Tone: mid frame, hi products',
      tone: 'mid',
    },
    {
      name: 'clothing-rack',
      description: 'Clothing rack — garments on hangers, a display of choice and size',
      kit: 'tube + slabOf',
      recipe: 'Tube frame: two uprights (r:0.6, h:30) on a cross base tube (r:0.6, w:24), top rail tube (r:0.6, w:24). Thin slab hangers (w:0.4, h:0.4, d:5) hung from the rail at intervals, with small slab garments (w:6, h:9, d:1) on each. Tone: lo frame, hi garments',
      tone: 'lo',
    },
    {
      name: 'display-stand',
      description: 'Display stand — a single featured item raised for attention',
      kit: 'tube + extrude',
      recipe: 'Tube post (r:1, h:18) on a square slab base (w:10, d:10, h:1). Platform slab (w:12, d:12, h:0.8) at the top. Optional small product resting on the platform. Tone: mid',
      tone: 'mid',
    },
    {
      name: 'mannequin',
      description: 'Mannequin — a figure dressed in merchandise; the storefront focal point',
      kit: 'lathe + cylinder',
      recipe: 'Head: lathe sphere (r:2.2). Torso: lathe tapered body (r:3 to r:2, h:12). Stand: tube (r:0.6, h:8) on a round lathe base (r:5, h:1). Arms as short tubes (r:0.7). Dressed with a slab garment wrap. Tone: lit when it is the feature',
      tone: 'lit',
    },
    {
      name: 'store-sign',
      description: 'Store sign — brand name mounted above the entrance',
      kit: 'extrude + tube',
      recipe: 'Wide slab (w:36, h:6, d:1.5) with faceText store name in bold letters. Mounted on two tube brackets (r:0.6) angled out from the facade. Brand red face (the accent). Tone: hi',
      tone: 'hi',
    },
    {
      name: 'barcode-scanner',
      description: 'Handheld barcode scanner — reads a product identity at the point of sale',
      kit: 'extrude',
      recipe: 'Pistol shape: body slab (w:5, h:7, d:3) with a sloped handle slab. Scan window as a small lit slab on the front face. Cable as a thin tube curling back to the register. Tone: lo body, lit window',
      tone: 'lo',
    },
    {
      name: 'receipt-printer',
      description: 'Receipt printer — a record of the transaction, the proof of sale',
      kit: 'extrude + slabOf',
      recipe: 'Small box (w:9, h:5, d:7) in dark tone with a slot on top. Paper strip: thin slab (w:6, h:0.15, d:14) in receipt cream, curling out of the slot and draping over the front. faceText line items as tiny ticks. Tone: lo body, hi paper',
      tone: 'lo',
    },
    {
      name: 'receipt-roll',
      description: 'Receipt paper roll — a stack of transactions waiting to be printed',
      kit: 'cylinder',
      recipe: 'Cylinder (r:2.5, h:6) in receipt cream, with a small hole disc (r:0.8) on each end face in darker tone. Trailing paper tab as a thin slab. Tone: hi',
      tone: 'hi',
    },
    {
      name: 'price-tag',
      description: 'Price tag — a product label with its price, the bridge between display and value',
      kit: 'extrude + tube',
      recipe: 'Tiny slab (w:4, h:0.3, d:2.5) on a thread tube (r:0.2, h:3). Tag face gets faceText price in red. Small hole disc at the top. Tone: hi',
      tone: 'hi',
    },
    {
      name: 'shopping-bag',
      description: 'Shopping bag — goods taken home; the completed purchase in the customer hand',
      kit: 'extrude',
      recipe: 'Extruded trapezoid body (w:12 bottom, w:14 top, d:6, h:14) in kraft tone. Handles as two thin tube arcs (r:0.4) rising from the top edge. Brand red sticker slab on the front face. Tone: mid',
      tone: 'mid',
    },
    {
      name: 'gift-box',
      description: 'Gift box — a wrapped present, a purchase made as a gift',
      kit: 'extrude + slabOf',
      recipe: 'Small box (w:8, h:6, d:8) in box brown with a lid slab. Thin slab ribbon (w:1, h:0.3, d:8.4) across the top and down the front. Small bow as two tiny extruded loops on the ribbon centre. Tone: mid box, hi ribbon',
      tone: 'mid',
    },
    {
      name: 'loyalty-card',
      description: 'Loyalty card — a customer identity that carries repeat-purchase rewards',
      kit: 'extrude',
      recipe: 'Tiny flat slab (w:8, h:0.3, d:5) with rounded corners, brand red face, faceText member name and a small barcode strip slab. Optional hole disc for a key ring. Tone: hi',
      tone: 'hi',
    },
    {
      name: 'warehouse-rack',
      description: 'Warehouse rack — tall shelving holding stock in bays and levels',
      kit: 'tube + slabOf + cylinder',
      recipe: 'Tall tube frame: 4 uprights (r:0.7, h:44) at the corners, with horizontal tube beams (r:0.5) every 10 units. Load slabs (w:18, d:10, h:0.6) at each level. Small boxes (w:4-6, h:4-5, d:4) on the slabs, each with a small label slab. Tone: lo frame, mid boxes',
      tone: 'lo',
    },
    {
      name: 'conveyor-belt',
      description: 'Sorting conveyor — items moved along a line, the flow of fulfillment',
      kit: 'extrude + tube + cylinder',
      recipe: 'Track: long slab belt (w:50, d:8, h:1) in dark tone. Rollers: tube rods (r:0.6) across the belt ends, with cylinder rollers (r:1, d:8) under it. Support legs: thin tube posts (r:0.5, h:10). Small box packages (w:4, h:4, d:4) riding the belt, one with a flow animation. Tone: lo belt, mid frame',
      tone: 'lo',
    },
    {
      name: 'package',
      description: 'Parcel — a boxed shipment, the unit of delivery',
      kit: 'extrude + slabOf',
      recipe: 'Small box (w:8, h:6, d:6) in box brown with a taped seam as a thin slab stripe on top. Shipping label: thin slab (w:4, h:0.2, d:3) in bond cream on one face with faceText order number and a tiny barcode strip. Tone: mid',
      tone: 'mid',
    },
  ],

  materials: {
    palette: 'Store white (#f4f4f0), shelf grey (#a0a0a0), bag kraft (#c8a870), brand red (#d02020), receipt cream (#f8f0d8), box brown (#8a6a40)',
    accent: 'Brand red for signs, price tags and loyalty cards; kraft for bags; box brown for packages',
    texture: 'Smooth moulded plastic on fittings, faint corrugation on box brown, fine grain on kraft paper, soft matte store white',
    note: 'Clean, bright and orderly. Products supply the colour; fixtures stay neutral. Red marks the thing the customer should notice',
  },

  antiPatterns: [
    'Cluttered or randomly stacked shelves (products are faced, aligned and grouped by colour)',
    'Real brand logos or trademarked store designs (use a generic store name and red accent)',
    'Gleaming luxury showroom look (this is a working shop floor and warehouse, not a boutique)',
    'Floating or unanchored boxes (every package sits on a slab, rack or belt)',
    'Red on everything (reserve brand red for signs, tags and the lit accent)',
    'Empty shelves and racks (show stock, with some gaps to suggest demand)',
  ],

  defaultStyle: 'pastel',
};

registerDomain(domain);
export default domain;
