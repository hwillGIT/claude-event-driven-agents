// Accounting & Financial Instruments domain vocabulary
// Unlike the natural-world metaphors (gardens, kitchens), these use the actual
// visual language of finance and accounting as physical 3D objects.
//
// A T-account is a real thing: a physical wooden T-shaped frame with pegs.
// A ledger is a real thing: a bound book with ruled columns.
// An amortization table is a real thing: a printed schedule on paper.
// These are not metaphors FOR something else — they ARE the domain.

import { registerDomain } from '../domain-core.mjs';

// --- 1. Double-Entry Ledger: the posting flow ---
const ledger = {
  name: 'accounting-ledger',
  label: 'Double-Entry Ledger',
  description: 'A bound ledger book on a clerk desk with journal entries posting to accounts — debits must equal credits',
  highlights: 'recording, audit trail, balance, double-entry symmetry, immutability',
  hides: 'speed, real-time processing, scale',
  aspects: ['recording', 'journal', 'posting', 'audit-trail', 'double-entry',
            'bookkeeping', 'accounting', 'ledger', 'transaction'],

  scenes: [
    'Clerk desk with open ledger, inkwell, pen, and blotter',
    'Journal-to-ledger posting: arrows from one open book to another',
    'Stack of closed ledgers on a shelf, spines labeled by period',
  ],

  parts: [
    { name: 'ledger-book', description: 'Open bound ledger with ruled columns — the main record', kit: 'extrude', recipe: 'Two slab pages (w:20, d:14, h:0.3 each) hinged at spine. Column rules as thin lines. Row entries as faint horizontal lines. Spine: small cylinder between pages', tone: 'mid' },
    { name: 'journal-book', description: 'The source journal where transactions are first recorded', kit: 'extrude', recipe: 'Similar to ledger but slightly smaller, with date/description/amount columns visible', tone: 'mid' },
    { name: 'posting-arrow', description: 'Arrow from journal entry to ledger account — the posting flow', kit: 'tube', recipe: 'Curved tube from one book to another with arrowhead (small extruded triangle). Color: accent', tone: 'lit' },
    { name: 'column-ruler', description: 'Brass column ruler laid across the page — alignment tool', kit: 'extrude', recipe: 'Long thin slab (w:18, d:0.4, h:0.2) with notches at column positions. Brass tone', tone: 'hi' },
    { name: 'inkwell', description: 'Glass inkwell — the medium of permanent record', kit: 'lathe', recipe: 'Small bottle (r:1.5, h:2) with wide mouth. Dark ink visible inside (dark disc). Cork or brass cap beside it', tone: 'mid' },
    { name: 'dip-pen', description: 'Steel nib pen — the instrument of recording', kit: 'tube + extrude', recipe: 'Thin tube handle (r:0.3, h:10) with flat nib (tiny extruded triangle). Resting in pen tray (small slab groove)', tone: 'hi' },
    { name: 'blotter', description: 'Ink blotter — absorbs excess, prevents smudging, represents finality', kit: 'lathe + slab', recipe: 'Curved handle (lathe half-cylinder, r:3, h:1.5) on a flat pad (slab w:8, d:3, h:0.3). Resting on desk', tone: 'lo' },
    { name: 'desk', description: 'Sloped writing desk with leather inlay — the workspace', kit: 'extrude + slabOf', recipe: 'Angled top surface (tilted slab, w:30, d:20) on a pedestal base. Green leather inlay (inner slab, slightly recessed). Brass corner protectors', tone: 'mid' },
    { name: 'rubber-stamp', description: 'Date stamp — marks when an entry was posted', kit: 'lathe', recipe: 'Cylindrical handle (r:1.5, h:4) with flat rubber base. Ink pad beside it (small flat slab)', tone: 'lo' },
    { name: 'balance-tick', description: 'The tick mark that confirms debits equal credits', kit: 'lineSvg', recipe: 'A checkmark drawn on the page — green when balanced, red when not', tone: 'lit' },
    { name: 'closed-ledger', description: 'Completed period ledger, spine labeled — archived record', kit: 'extrude', recipe: 'Thick slab (w:3, d:14, h:20) standing upright. Spine label as faceText with period name. Color varies by age', tone: 'lo' },
    { name: 'trial-balance-sheet', description: 'Summary sheet showing all account balances must zero', kit: 'extrude', recipe: 'Thin slab (like a page) pinned to a board stand. Two columns of numbers with a total line at bottom', tone: 'hi' },
  ],

  materials: {
    palette: 'Victorian counting house: mahogany desk (#3a1a0a), ledger cream (#f4ece0), brass fittings (#b8944a), green leather (#1a3a1a), black ink (#0a0a0a), red ink (#8a1a1a)',
    accent: 'Brass for instruments, green leather for the desk surface, red and black ink for entries',
    texture: 'Smooth leather, ruled paper lines, wood grain on desk, polished brass',
    note: 'This is a 19th-century counting house. Everything is precise, ruled, and permanent. The feeling is of careful, irreversible recording.',
  },

  antiPatterns: [
    'Spreadsheet or screen imagery (this is physical pen-and-ink)',
    'Modern office supplies (use period instruments: dip pen, blotter, brass)',
    'Casual or messy desk (a bookkeeper desk is ordered and precise)',
    'Calculator or adding machine (those belong to a different era)',
  ],

  defaultStyle: 'copper-engraving',
};

// --- 2. T-Account Frame: debits and credits ---
const tAccount = {
  name: 'accounting-t-account',
  label: 'T-Account Frame',
  description: 'A physical T-shaped wooden frame with pegs for debit and credit tokens — the fundamental unit of accounting',
  highlights: 'balance, symmetry, debit vs credit, classification, the accounting equation',
  hides: 'narrative, timing, the why behind transactions',
  aspects: ['balance', 'debit', 'credit', 'classification', 'equation',
            'assets', 'liabilities', 'equity', 't-account', 'accounting'],

  scenes: [
    'Row of T-frames on a wall, each labeled with an account name',
    'Single large T-frame with weighted tokens on each side',
    'The accounting equation as three linked T-frames: Assets = Liabilities + Equity',
  ],

  parts: [
    { name: 't-frame', description: 'Wooden T-shaped frame — the fundamental structure. Horizontal bar = account name, vertical bar = divider between debit and credit', kit: 'extrude + tube', recipe: 'Horizontal bar (tube r:0.4, w:16) with vertical bar hanging from center (tube r:0.4, h:12). Mounted on a backboard (slab w:18, d:1, h:14). Left side labeled DEBIT, right side CREDIT', tone: 'mid' },
    { name: 'token-debit', description: 'Weighted brass token placed on the debit (left) side — represents a debit entry', kit: 'lathe', recipe: 'Small disc (r:1.2, h:0.4) with stamped value. Brass tone. Stacks when multiple debits', tone: 'hi' },
    { name: 'token-credit', description: 'Weighted brass token placed on the credit (right) side', kit: 'lathe', recipe: 'Same as debit token but slightly different color (silver/steel tone)', tone: 'hi' },
    { name: 'account-label', description: 'Brass nameplate at top of the T — the account name', kit: 'extrude', recipe: 'Small slab (w:10, h:0.3, d:1.5) with engraved text. Mounted on horizontal bar', tone: 'hi' },
    { name: 'balance-indicator', description: 'Small balance beam at the bottom — tips left (debit heavy) or right (credit heavy)', kit: 'tube + lathe', recipe: 'Thin beam (tube w:8) on a fulcrum (small triangle). Tips to show which side is heavier', tone: 'lit' },
    { name: 'peg-row', description: 'Row of pegs on each side where tokens hang — represents line items', kit: 'tube', recipe: 'Short horizontal pegs (tube r:0.15, h:1) in a vertical column, spaced evenly. Tokens slot onto pegs', tone: 'lo' },
    { name: 'equation-chain', description: 'Chain or rod linking three T-frames together — the accounting equation', kit: 'tube', recipe: 'Horizontal tube connecting three T-frames with = and + signs as small plates between them', tone: 'mid' },
    { name: 'normal-balance-flag', description: 'Small flag indicating which side is the normal balance for this account type', kit: 'extrude', recipe: 'Tiny slab flag (w:1, h:0.6) on a thin wire. Green = normal side, positioned on debit or credit as appropriate', tone: 'mid' },
  ],

  materials: {
    palette: 'Craftsman wood: oak frame (#6a5a40), brass tokens (#b8944a), steel tokens (#8a8a90), blackboard backing (#1a1a18), chalk white (#f0ede4), ledger line red (#8a2020)',
    accent: 'Brass for debit tokens, steel for credit tokens, red line for the T divider',
    texture: 'Turned wood, stamped brass, smooth steel, ruled backing',
    note: 'Think of a physical teaching aid in an accounting classroom — wooden, tactile, weighted.',
  },

  antiPatterns: [
    'Abstract arrows or flow charts (the T-frame IS the visual)',
    'Digital spreadsheet columns (physical tokens, not cells)',
    'Unbalanced frames without showing why (always show both sides)',
  ],

  defaultStyle: 'hatch',
};

// --- 3. Amortization Clock: the schedule ---
const amortization = {
  name: 'accounting-amortization',
  label: 'Amortization Clock',
  description: 'A mechanical clock or orrery where gears represent principal, interest, and time — each tick is a payment',
  highlights: 'time-based repayment, principal vs interest split, declining balance, the cost of money over time',
  hides: 'the borrower experience, risk, the relationship',
  aspects: ['amortization', 'repayment', 'interest', 'principal', 'schedule',
            'time-value', 'payment', 'term', 'rate', 'compounding'],

  scenes: [
    'Mechanical clock with exposed gears showing principal and interest wheels turning',
    'Orrery-style model where a payment arm sweeps around a declining spiral',
    'Scroll unrolling from a spool, each line a payment with principal/interest split',
  ],

  parts: [
    { name: 'clock-face', description: 'Main dial face with month markers — represents the loan term', kit: 'lathe + radialTicks', recipe: 'Large disc (r:12) with radial tick marks for each payment period. Month numbers around the edge. The term is the circumference', tone: 'mid' },
    { name: 'principal-gear', description: 'Large gear wheel — the principal amount, shrinking as payments are made', kit: 'lathe', recipe: 'Gear disc (r:8) with teeth around edge. Starts large, visually shrinks over time. Blue/teal tone', tone: 'hi' },
    { name: 'interest-gear', description: 'Smaller gear meshed with principal — interest calculated on remaining balance', kit: 'lathe', recipe: 'Gear disc (r:5) meshed with principal gear. Spins faster early (more interest), slower later. Amber tone', tone: 'hi' },
    { name: 'payment-hand', description: 'Clock hand sweeping around the dial — each position is one payment', kit: 'extrude', recipe: 'Long thin pointer (w:10, h:0.3, d:0.5) pivoting at center. The lit accent', tone: 'lit' },
    { name: 'balance-spiral', description: 'Declining spiral engraved on the face — the remaining balance over time', kit: 'tube', recipe: 'Spiral tube from outer edge inward, getting tighter. The radius at any point = remaining principal', tone: 'mid' },
    { name: 'rate-dial', description: 'Small subsidiary dial showing the interest rate — a control knob', kit: 'lathe + radialTicks', recipe: 'Small dial (r:3) with rate markings (2%-15%). Pointer shows current rate. Turning it changes the payment split', tone: 'mid' },
    { name: 'payment-counter', description: 'Mechanical counter showing the current payment amount', kit: 'extrude', recipe: 'Row of digit wheels (small cylinders side by side) in a housing. Shows the payment amount in digits', tone: 'hi' },
    { name: 'scroll-tape', description: 'Paper tape unrolling from the clock — the printed amortization schedule', kit: 'extrude + lathe', recipe: 'Thin slab (like a receipt) unrolling from a spool (lathe cylinder). Each line shows: payment #, principal, interest, balance', tone: 'lo' },
    { name: 'escapement', description: 'The tick mechanism — each tick is one payment period', kit: 'extrude', recipe: 'Small anchor-shaped piece that rocks back and forth. Each tick = one month. The rhythm of repayment', tone: 'mid' },
    { name: 'pendulum', description: 'The pendulum — represents the regularity of scheduled payments', kit: 'tube + lathe', recipe: 'Rod (tube h:14) with weight (lathe disc) at bottom. Swings steadily. Miss a payment = the pendulum stutters', tone: 'lo' },
  ],

  materials: {
    palette: 'Horological: brass mechanism (#b8944a), steel gears (#7a7a80), mahogany case (#3a1a0a), ivory dial (#f4ece0), blued steel hands (#2a4a6a), paper tape (#f8f4e8)',
    accent: 'Brass for principal, blued steel for interest, ivory for the dial face',
    texture: 'Polished brass, brushed steel, turned wood, engraved markings',
    note: 'This is a precision instrument — a horologist made it. Every gear tooth is counted. The beauty is in the mechanism.',
  },

  antiPatterns: [
    'Digital calculator or spreadsheet (this is a mechanical clock)',
    'Simple pie charts (the whole point is the TIME dimension)',
    'Static display (the gears should turn, the hand should sweep)',
  ],

  defaultStyle: null,
};

// --- 4. Balance Sheet Scales: the equation ---
const balanceSheet = {
  name: 'accounting-balance-sheet',
  label: 'Balance Sheet Scales',
  description: 'A three-pan precision balance where Assets must equal Liabilities plus Equity — the fundamental equation made physical',
  highlights: 'the accounting equation, financial position, what you own vs what you owe, solvency',
  hides: 'cash flow, timing, profitability',
  aspects: ['balance-sheet', 'assets', 'liabilities', 'equity', 'solvency',
            'financial-position', 'net-worth', 'equation', 'accounting'],

  scenes: [
    'Three-pan precision balance on a marble plinth: left pan (assets), right pan split into two (liabilities + equity)',
    'Apothecary-style cabinet where each drawer is a line item, grouped into asset/liability/equity sections',
    'Surveyor level on a tripod, spirit bubble showing whether the books are level',
  ],

  parts: [
    { name: 'central-pillar', description: 'The fulcrum post — represents the equal sign in A = L + E', kit: 'lathe', recipe: 'Turned brass pillar (r:1.5, h:20) on a marble base (slab w:12, d:12, h:2). Fluted shaft, capital at top', tone: 'mid' },
    { name: 'asset-pan', description: 'Left pan — holds everything the business owns', kit: 'lathe + tube', recipe: 'Large disc pan (r:8) on three chains (tubes). Holds physical tokens/blocks representing asset categories', tone: 'hi' },
    { name: 'liability-pan', description: 'Right upper pan — everything the business owes', kit: 'lathe + tube', recipe: 'Medium disc pan (r:6) on chains. Connected to equity pan below by a yoke', tone: 'hi' },
    { name: 'equity-pan', description: 'Right lower pan — the residual ownership', kit: 'lathe + tube', recipe: 'Medium disc pan (r:6) below liability pan, on the same arm. Their combined weight must balance assets', tone: 'hi' },
    { name: 'asset-blocks', description: 'Weighted blocks representing asset categories — cash, receivables, inventory, property', kit: 'extrude', recipe: 'Small colored slabs of different sizes stacked on the asset pan. Each labeled. Cash is gold, property is stone, receivables are parchment', tone: 'mid' },
    { name: 'liability-blocks', description: 'Weighted blocks for liabilities — loans payable, accounts payable, bonds', kit: 'extrude', recipe: 'Small colored slabs on liability pan. Red-tinted. Each labeled with the obligation', tone: 'mid' },
    { name: 'equity-block', description: 'The equity block — retained earnings plus invested capital', kit: 'extrude', recipe: 'Single larger block on equity pan. Blue-green tint. Heavier when the business is healthy', tone: 'mid' },
    { name: 'spirit-level', description: 'Bubble level on the beam — shows whether the equation balances', kit: 'extrude + lathe', recipe: 'Glass tube (thin cylinder) with bubble (small sphere). Mounted on the beam. Centered = balanced', tone: 'lit' },
    { name: 'reference-weights', description: 'Calibration weights in a velvet box — the standards', kit: 'lathe', recipe: 'Set of brass cylinders (graduated sizes) in a fitted case (slab with recesses)', tone: 'lo' },
    { name: 'plinth', description: 'Marble base — solidity and permanence of the financial position', kit: 'extrude', recipe: 'Wide marble slab with beveled edges. Engraved with the equation: A = L + E', tone: 'lo' },
  ],

  materials: {
    palette: 'Precision instrument: polished brass (#b8944a), marble white (#e8e4e0), asset gold (#c8a830), liability red (#a03020), equity teal (#0e8a78), mahogany (#3a1a0a)',
    accent: 'Gold for assets, red for liabilities, teal for equity — the three colors of accounting',
    texture: 'Polished brass, veined marble, velvet-lined cases, engraved lettering',
    note: 'This is a precision scientific instrument for measuring financial position. It belongs in a museum of commerce.',
  },

  antiPatterns: [
    'Simple two-pan scale (the three-pan structure IS the accounting equation)',
    'Pie chart thinking (this is about balance, not proportions)',
    'Modern financial dashboards (this is physical, weighed, measured)',
  ],

  defaultStyle: 'copper-engraving',
};

// --- 5. Cash Flow Waterfall: the river of money ---
const cashFlow = {
  name: 'accounting-cash-flow',
  label: 'Cash Flow Waterfall',
  description: 'A stepped water feature where money flows down through operating, investing, and financing channels into a collection basin',
  highlights: 'cash movement, sources and uses, liquidity, the three cash flow activities, burn rate',
  hides: 'accrual accounting, non-cash items, timing differences',
  aspects: ['cash-flow', 'liquidity', 'operating', 'investing', 'financing',
            'burn-rate', 'runway', 'inflow', 'outflow', 'waterfall'],

  scenes: [
    'Three-tier stepped fountain: operating (top), investing (middle), financing (bottom) → collection basin',
    'Mill race with three sluice gates controlling flow into a reservoir',
    'Aqueduct with three arched channels merging into a cistern',
  ],

  parts: [
    { name: 'source-basin', description: 'Top basin — total revenue entering the system', kit: 'extrude + cylinder', recipe: 'Wide shallow basin (slab w:16, d:10, h:1) with water (blue disc inside). Elevated on a stone plinth. The starting pool', tone: 'mid' },
    { name: 'operating-channel', description: 'First waterfall — operating cash flow (revenue minus operating expenses)', kit: 'extrude', recipe: 'Stepped channel (series of descending slabs) from source to operating pool. Width represents volume. The main flow', tone: 'hi' },
    { name: 'investing-channel', description: 'Second channel — investing activities (capex, acquisitions, asset sales)', kit: 'extrude', recipe: 'Side channel branching from operating pool, descending to investing pool. Usually outflow (downward)', tone: 'mid' },
    { name: 'financing-channel', description: 'Third channel — financing activities (debt, equity, dividends)', kit: 'extrude', recipe: 'Channel from investing pool to collection basin. Can flow upward (new debt/equity) or downward (repayment)', tone: 'mid' },
    { name: 'collection-basin', description: 'Bottom basin — net cash position (ending cash balance)', kit: 'extrude + cylinder', recipe: 'Large basin at the lowest level. Water level = ending cash. The lit accent. A gauge on the side shows the level', tone: 'lit' },
    { name: 'sluice-gate', description: 'Control gate on each channel — represents management decisions about spending', kit: 'extrude', recipe: 'Small hinged slab in each channel. Open = cash flows through. Partially closed = reduced flow', tone: 'hi' },
    { name: 'level-gauge', description: 'Graduated gauge on the collection basin — shows months of runway', kit: 'tube + sideTicks', recipe: 'Vertical tube on basin wall with tick marks. Marks labeled in months. Pointer shows current level', tone: 'hi' },
    { name: 'overflow-drain', description: 'Overflow spout — what happens when cash exceeds needs (dividends, buybacks)', kit: 'tube', recipe: 'Tube from near the top of collection basin leading out. Only flows when basin is very full', tone: 'lo' },
    { name: 'pump', description: 'Pump that can push water upward — represents debt or equity raising', kit: 'lathe + tube', recipe: 'Small mechanical pump beside the financing channel. Can push water from bottom back to top', tone: 'mid' },
    { name: 'meter', description: 'Flow meter on each channel — measures the rate of cash movement', kit: 'lathe + radialTicks', recipe: 'Small dial face (lathe disc) on each channel showing flow rate. The BI metric readout point', tone: 'mid' },
  ],

  materials: {
    palette: 'Hydraulic engineering: cut stone (#8a8a7a), water blue (#3080b0), brass fittings (#b8944a), iron gates (#5a5a60), marble basin (#e8e4e0), copper pipe (#c08050)',
    accent: 'Blue for water/cash, brass for measurement instruments, iron for control gates',
    texture: 'Cut stone channels, polished marble basins, hammered iron, still and moving water',
    note: 'This is a hydraulic model — like a Victorian water calculator or a Phillips Machine (MONIAC). Cash is literally water.',
  },

  antiPatterns: [
    'Waterfall chart (the bar chart kind) — this is a PHYSICAL waterfall',
    'Abstract arrows (water flows through real channels)',
    'Mixing cash and accrual concepts (this is strictly cash)',
  ],

  defaultStyle: 'blueprint',
};

for (const d of [ledger, tAccount, amortization, balanceSheet, cashFlow]) {
  registerDomain(d);
}

export { ledger, tAccount, amortization, balanceSheet, cashFlow };
export default { ledger, tAccount, amortization, balanceSheet, cashFlow };
