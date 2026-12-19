// Banking underwriting domain: 6 metaphorical views of loan qualification
// Each sub-domain maps the underwriting process to a different physical world

import { registerDomain } from './domain-core.mjs';

// --- 1. Canal Locks: Sequential stage-gate qualification ---
const canalLocks = {
  name: 'underwriting-canal',
  label: 'Canal Locks (Pipeline)',
  description: 'The loan application is a boat rising through canal locks — each gate opens only when the water levels match',
  highlights: 'sequential qualification; stage gates; criteria that must be met before advancing; the irreversibility of each stage',
  hides: 'parallel analysis, the speed of automated decisioning',
  aspects: ['pipeline', 'stages', 'qualification', 'gates', 'sequential', 'approval-flow',
            'underwriting', 'loan-processing', 'workflow'],

  scenes: [
    'Flight of 5 canal locks, each labeled with an underwriting stage',
    'A boat (the application) mid-rise between locks, with water pouring in',
    'Lock keeper control panel with levers for each gate',
  ],

  parts: [
    { name: 'lock-chamber', description: 'One canal lock = one underwriting stage (screening, credit, collateral, risk, decision)', kit: 'extrude', recipe: 'U-shaped walls (two tall slabs + floor slab), water inside as a blue-tinted disc. Each chamber slightly higher than the previous', tone: 'mid' },
    { name: 'lock-gate', description: 'Gate between stages = criteria checkpoint. Opens only when levels match', kit: 'extrude', recipe: 'Thick slab door in the wall between chambers. Hinged (tube pivot). Closed = red accent, Open = green accent', tone: 'hi' },
    { name: 'boat', description: 'The loan application moving through the process', kit: 'lathe', recipe: 'Simple hull (lathe half-cylinder, r:4, l:12). Cargo boxes on deck = documents. This is the lit accent', tone: 'lit' },
    { name: 'water-level', description: 'Qualification score — rises as criteria are met', kit: 'cylinder', recipe: 'Flat disc inside each chamber, z-height represents qualification progress. Blue tint', tone: 'mid' },
    { name: 'sluice-valve', description: 'The mechanism that lets water (data) flow between stages', kit: 'lathe + tube', recipe: 'Wheel valve on a tube pipe between chambers. Turning it fills the next chamber', tone: 'mid' },
    { name: 'level-gauge', description: 'Measuring stick showing how much qualification is complete', kit: 'tube + sideTicks', recipe: 'Vertical tube on chamber wall with tick marks and a pointer. Reads the water level', tone: 'hi' },
    { name: 'lock-keeper-hut', description: 'Control room = underwriting dashboard', kit: 'extrude', recipe: 'Small building at the top of the flight with a window overlooking all locks. Levers inside', tone: 'lo' },
    { name: 'towpath', description: 'The path alongside = audit trail', kit: 'slabOf', recipe: 'Narrow slab running along all chambers, with milestone markers', tone: 'lo' },
    { name: 'mooring-bollard', description: 'Hold point = application on hold / pending review', kit: 'lathe', recipe: 'Short thick cylinder on the towpath. Rope from boat to bollard = waiting state', tone: 'lo' },
    { name: 'overflow-weir', description: 'Decline path = application rejected, water flows away', kit: 'extrude', recipe: 'Low wall at the side of a chamber with water pouring over into a drain channel', tone: 'faint' },
  ],

  materials: {
    palette: 'Canal heritage: stone grey (#8a8a80), water blue (#3080b0), lock wood (#5a4a30), towpath cream (#d4c8a8), brass fittings (#b8944a), signal red (#c03030), signal green (#30a060)',
    accent: 'Brass for mechanism, blue for water/progress, red/green for gate state',
    texture: 'Weathered stone on walls, wood grain on gates, calm water reflection',
    note: 'The scene should feel solid and historic — engineered infrastructure, not a cartoon',
  },

  antiPatterns: [
    'Conveyor belts or factory imagery (this is water infrastructure, not a factory)',
    'Digital screens or dashboards (use analog gauges and mechanical levers)',
    'Bright primary colors (use heritage tones — stone, brass, wood)',
  ],

  defaultStyle: null,
};

// --- 2. Assay Office: Testing purity and quality ---
const assayOffice = {
  name: 'underwriting-assay',
  label: 'Assay Office (Due Diligence)',
  description: 'The underwriter is an assayer testing the purity of the business — touchstone, acid test, scales, hallmark stamp',
  highlights: 'testing quality; due diligence; the rigor of analysis; certification and trust marks',
  hides: 'the speed of the process, the volume of applications',
  aspects: ['due-diligence', 'credit-analysis', 'testing', 'quality', 'verification',
            'underwriting', 'assessment', 'certification'],

  scenes: [
    'Assay bench with touchstone, acid bottles, scales, and magnifying glass',
    'Hallmarking station with punches, anvil, and certification stamps',
    'Sample vault with labeled test specimens in a rack',
  ],

  parts: [
    { name: 'touchstone', description: 'Black basalt slab = the reference standard that credit is tested against', kit: 'slabOf', recipe: 'Dark slab (w:20, d:12, h:2) with gold streak marks on top (faint lines). The core testing instrument', tone: 'hi' },
    { name: 'acid-bottles', description: 'Row of reagent bottles = different analysis tests (DTI, LTV, DSCR)', kit: 'lathe', recipe: '4-5 small bottles (lathe, r:2, h:6) with label text, in a wooden rack. Each tests a different ratio', tone: 'mid' },
    { name: 'balance-scale', description: 'Precision balance = weighing risk against reward', kit: 'tube + lathe', recipe: 'Post (tube h:30) with beam (tube h:20) and two pans (lathe disc r:8) on chains (tube). The lit accent', tone: 'lit' },
    { name: 'magnifying-glass', description: 'Inspection lens = deep dive into financials', kit: 'lathe + tube', recipe: 'Ring (lathe, r:6, tube r:0.8) on handle (tube, r:1, h:10). Hovering over a document', tone: 'hi' },
    { name: 'hallmark-punch', description: 'Steel stamp = approval mark, certification', kit: 'lathe', recipe: 'Cylindrical punch (r:2, h:8) with flat face. Set includes 4 punches for different marks (approved, conditional, declined, referred)', tone: 'mid' },
    { name: 'anvil', description: 'Small anvil block = the firm surface where decisions are struck', kit: 'lathe', recipe: 'Classic anvil profile (wide base, narrow waist, flat top with horn)', tone: 'lo' },
    { name: 'specimen-tray', description: 'Sample tray = the application documents being analyzed', kit: 'extrude', recipe: 'Shallow divided tray (like a seed tray) with small samples in each cell — represents different document types', tone: 'lo' },
    { name: 'certificate', description: 'Hallmark certificate = the underwriting decision letter', kit: 'extrude', recipe: 'Parchment slab (w:16, h:0.3, d:20) with wax seal (small red disc) and pen', tone: 'mid' },
    { name: 'reference-weights', description: 'Calibrated weights = benchmark criteria and thresholds', kit: 'lathe', recipe: 'Set of brass weights (3-5 graduated cylinders) in a felt-lined box', tone: 'mid' },
    { name: 'ledger-book', description: 'Record of all tests performed = audit log', kit: 'extrude', recipe: 'Thick slab (layered pages) with spine and clasp. Open to a page with line entries', tone: 'lo' },
  ],

  materials: {
    palette: 'Assay heritage: dark bench wood (#2a1a0a), brass (#b8944a), basalt black (#1a1a18), parchment (#f0e4c8), acid green (#80a040), wax red (#a03020)',
    accent: 'Gold/brass for precision instruments, red for the seal, green for acid test pass',
    texture: 'Polished wood bench, matte basalt, hammered brass, smooth parchment',
    note: 'This should feel like a master craftsperson workspace — precise, serious, centuries of tradition',
  },

  antiPatterns: [
    'Modern lab equipment (this is traditional craftsmanship, not a chemistry lab)',
    'Digital readouts (use analog scales, visual comparison, manual stamps)',
    'Bright or playful colors (use heritage craft tones)',
  ],

  defaultStyle: 'copper-engraving',
};

// --- 3. Medical Exam: Financial health check ---
const medicalExam = {
  name: 'underwriting-medical',
  label: 'Medical Exam (Health Check)',
  description: 'The business gets a financial health examination — vital signs, blood pressure, X-ray, triage classification, prognosis',
  highlights: 'diagnosis; measuring vital signs; looking beneath the surface; classifying severity; prognosis',
  hides: 'the business relationship, negotiation, the human judgment in underwriting',
  aspects: ['health-check', 'financial-health', 'diagnosis', 'risk-assessment',
            'ratios', 'stress-test', 'underwriting'],

  scenes: [
    'Examination room with vital signs monitors and an exam table',
    'Triage station with colored tags and priority board',
    'Diagnostic lab with test results pinned to a light board',
  ],

  parts: [
    { name: 'exam-table', description: 'Where the business is examined = the application review workspace', kit: 'slabOf', recipe: 'Padded slab on tube legs. The business "lies here" for analysis', tone: 'mid' },
    { name: 'vital-signs-monitor', description: 'Real-time financial metrics = cash flow, revenue, margins displayed as waveforms', kit: 'slabOf + lineSvg', recipe: 'Screen slab on tube stand. Waveform line drawn on face = cash flow pattern. Numbers as faceText', tone: 'hi' },
    { name: 'blood-pressure-cuff', description: 'Debt-to-income ratio = squeezing to find the pressure point', kit: 'lathe', recipe: 'Cuff wrap (curved slab) with tube connected to gauge (cylinder face with radialTicks)', tone: 'mid' },
    { name: 'stethoscope', description: 'Listening to the business = reviewing statements, interviewing management', kit: 'tube + lathe', recipe: 'Y-shaped tube with earpieces (small lathe) and chest piece (lathe disc)', tone: 'hi' },
    { name: 'x-ray-lightbox', description: 'Looking beneath the surface = forensic accounting, hidden liabilities', kit: 'slabOf', recipe: 'Backlit slab on wall with translucent film clipped to it. Shows the "skeleton" of the business', tone: 'hi' },
    { name: 'triage-tags', description: 'Risk classification = red (high risk), yellow (moderate), green (low risk)', kit: 'extrude', recipe: 'Small colored slabs (3 colors) attached to applications. The classification system', tone: 'lit' },
    { name: 'thermometer', description: 'Interest rate / market temperature = how hot or cold conditions are', kit: 'tube + lathe', recipe: 'Mercury thermometer (tube with bulb) in a stand. Reading = current rate environment', tone: 'mid' },
    { name: 'prescription-pad', description: 'The conditions/covenants = the treatment plan for the loan', kit: 'extrude', recipe: 'Small slab pad with pen. FaceText with conditions written', tone: 'mid' },
    { name: 'chart-clipboard', description: 'The underwriting file = accumulating findings', kit: 'extrude', recipe: 'Slab with clip at top, pages behind. Hanging on the exam table', tone: 'lo' },
    { name: 'reflex-hammer', description: 'Stress test = tapping to see the response', kit: 'lathe + tube', recipe: 'Triangular rubber head (lathe) on thin handle (tube). Tests how the business reacts to shocks', tone: 'mid' },
  ],

  materials: {
    palette: 'Clinical calm: white (#f4f4f0), scrub blue (#4a8aaa), vital green (#40a060), alert red (#d04040), chart cream (#f8f0d8), steel (#a0a8b0)',
    accent: 'Green for healthy/approved, red for critical/declined, blue for in-process',
    texture: 'Smooth clinical surfaces, matte instruments, crisp paper',
    note: 'Clean and calm, not sterile. The reassurance of a good doctor, not the anxiety of an ER',
  },

  antiPatterns: [
    'Gore or graphic medical imagery (keep it instruments and charts)',
    'Cartoon band-aids or pills (treat it seriously)',
    'Dark or ominous atmosphere (this is a routine health check, not a crisis)',
  ],

  defaultStyle: 'pastel',
};

// --- 4. Greenhouse: Business viability evaluation ---
const greenhouse = {
  name: 'underwriting-greenhouse',
  label: 'Greenhouse (Viability)',
  description: 'Evaluating whether a business is ready to be transplanted into the market — root depth, soil quality, growth rate, hardiness',
  highlights: 'growth potential; viability; whether conditions support success; nurturing vs readiness',
  hides: 'the financial mechanics, interest rates, legal structure',
  aspects: ['viability', 'growth-potential', 'business-evaluation', 'market-readiness',
            'revenue-growth', 'underwriting', 'startup-assessment'],

  scenes: [
    'Greenhouse bench with plants at different growth stages being evaluated',
    'Potting station where a seedling is tested for root depth and health before transplanting',
    'Garden journal with growth records and weather forecasts',
  ],

  parts: [
    { name: 'seedling-in-pot', description: 'The business being evaluated = a young plant ready to be assessed', kit: 'lathe + tube', recipe: 'Terracotta pot (lathe) with soil disc and young stem (tube) with 2-3 leaves (extruded). The lit accent', tone: 'lit' },
    { name: 'root-inspection', description: 'Due diligence = pulling the plant to inspect roots (business history, fundamentals)', kit: 'lathe + tube', recipe: 'Pot tipped on side, root ball visible. Dense roots = strong history, sparse = weak foundation', tone: 'hi' },
    { name: 'soil-test-kit', description: 'Market analysis = testing whether the soil (market) can support this plant (business)', kit: 'extrude', recipe: 'Small tray with soil samples and pH test strips (colored thin slabs)', tone: 'mid' },
    { name: 'growth-ruler', description: 'Revenue/growth measurement = measuring how much the plant has grown', kit: 'tube + sideTicks', recipe: 'Vertical measuring stick next to the plant with marks and a sliding indicator', tone: 'mid' },
    { name: 'hardiness-tag', description: 'Risk rating = the plant zone tag (what conditions it can survive)', kit: 'extrude', recipe: 'Small colored tag on a stick in the soil. Color = risk level', tone: 'hi' },
    { name: 'watering-schedule', description: 'Cash flow requirements = how much water (capital) this plant needs', kit: 'extrude', recipe: 'Small calendar slab posted on the bench with water drop marks', tone: 'lo' },
    { name: 'greenhouse-thermometer', description: 'Market conditions = temperature the business operates in', kit: 'tube + lathe', recipe: 'Wall thermometer showing current and optimal ranges', tone: 'mid' },
    { name: 'transplant-pot', description: 'The approved loan / larger market = the bigger pot the plant graduates to', kit: 'lathe', recipe: 'Larger empty pot waiting beside the seedling. Ready to receive if approved', tone: 'mid' },
    { name: 'pruning-shears', description: 'Loan conditions/covenants = cutting back to strengthen growth', kit: 'extrude + tube', recipe: 'Small hand shears resting on the bench', tone: 'lo' },
    { name: 'garden-journal', description: 'Underwriting file = record of observations and measurements', kit: 'extrude', recipe: 'Open notebook with pencil, showing growth data entries', tone: 'lo' },
  ],

  materials: {
    palette: 'Warm greenhouse: terracotta (#c4714a), sage (#7a9e6e), soil (#4a3828), glass (#c8dce8), wood (#8a7a60), parchment (#f0e8d8)',
    accent: 'Terracotta for pots, bright green for healthy growth, warm light filtering through glass',
    texture: 'Clay, soil, wood grain, condensation on glass',
    note: 'Warm, nurturing, optimistic. This is about potential and care, not bureaucracy',
  },

  antiPatterns: [
    'Dead or dying plants (this is evaluation, not failure)',
    'Industrial greenhouse (small-scale, artisanal, one plant at a time)',
    'Charts or graphs on the bench (use physical growth measurement)',
  ],

  defaultStyle: 'pastel',
};

// --- 5. Vault & Scales: Risk-reward decision ---
const vaultScales = {
  name: 'underwriting-vault',
  label: 'Vault & Scales (Risk-Reward)',
  description: 'The underwriter weighs risk against reward on precision scales, then decides whether to open the vault',
  highlights: 'weighing and balancing; collateral valuation; the gravity of the decision; security and trust',
  hides: 'the process flow, the human relationship, speed',
  aspects: ['risk-reward', 'collateral', 'valuation', 'decision', 'security',
            'underwriting', 'loan-decision', 'approval'],

  scenes: [
    'Bank vault anteroom with scales, ledger desk, and the vault door',
    'Precision weighing station with graduated weights and balance',
    'Seal and stamp desk where the final decision is marked',
  ],

  parts: [
    { name: 'vault-door', description: 'The final approval gate = massive round door that opens only after all tests pass', kit: 'cylinder + lathe', recipe: 'Thick disc door (r:20, h:4) with combination dial (radialTicks) and handle bars (tubes). The centerpiece', tone: 'hi' },
    { name: 'precision-balance', description: 'Risk vs reward = two pans on a beam, risk weights on one side, opportunity on the other', kit: 'tube + lathe', recipe: 'Post (tube h:25) with beam (tube h:18) and two pans (lathe disc r:7). The lit accent', tone: 'lit' },
    { name: 'risk-weights', description: 'Individual risk factors = graduated brass weights, each labeled', kit: 'lathe', recipe: 'Set of 5-6 weights (small cylinders of increasing size) labeled: credit, DTI, LTV, industry, collateral', tone: 'mid' },
    { name: 'collateral-box', description: 'The collateral presented = strongbox containing the secured assets', kit: 'extrude', recipe: 'Metal-bound box with hasp and lock. Documents or deed visible inside', tone: 'mid' },
    { name: 'combination-dial', description: 'The underwriting criteria = each number must align for the vault to open', kit: 'cylinder + radialTicks', recipe: 'Large dial on vault door face with numbers and a pointer. All numbers must align', tone: 'hi' },
    { name: 'deposit-boxes', description: 'Individual loan files = wall of small numbered boxes', kit: 'extrude', recipe: 'Grid of small slabs in the vault wall, each with a number and small keyhole dot', tone: 'lo' },
    { name: 'gold-bar', description: 'Approved loan amount = the value released from the vault', kit: 'extrude', recipe: 'Small trapezoidal bar (gold tone) on a velvet pad (dark slab). The prize behind the door', tone: 'lit' },
    { name: 'wax-seal-desk', description: 'The approval station = where the final document is sealed', kit: 'slabOf', recipe: 'Small desk with seal stamp (lathe), wax stick, candle (tube + lathe flame), and certificate', tone: 'mid' },
    { name: 'clock', description: 'Time pressure = the deadline for the underwriting decision', kit: 'cylinder + radialTicks', recipe: 'Wall clock with roman numerals and hands. Time is always relevant in underwriting', tone: 'lo' },
    { name: 'ledger', description: 'The record of all transactions = the loan book', kit: 'extrude', recipe: 'Large open book with column lines and entries. Pen resting in the gutter', tone: 'lo' },
  ],

  materials: {
    palette: 'Vault heritage: vault steel (#6a7078), brass (#b8944a), marble (#e8e4e0), mahogany (#3a1a0a), gold (#c8a830), wax red (#8a2020), parchment (#f4f0e8)',
    accent: 'Gold for value, brass for precision instruments, red for the seal of approval',
    texture: 'Brushed steel, polished brass, veined marble, smooth leather, hammered gold',
    note: 'Gravitas and permanence. This is a decision that matters. Everything is weighty and substantial',
  },

  antiPatterns: [
    'Cartoon money bags or dollar signs',
    'Digital combination locks (use mechanical dials)',
    'Lightweight or flimsy materials (everything should feel heavy and permanent)',
  ],

  defaultStyle: 'copper-engraving',
};

// --- 6. Fortress: Financial strength testing ---
const fortress = {
  name: 'underwriting-fortress',
  label: 'Fortress (Strength Test)',
  description: 'The business financial position as a fortress being inspected — walls (assets), foundation (equity), moat (insurance), watchtower (monitoring)',
  highlights: 'structural strength; defensive layers; foundations; what protects against attack (default)',
  hides: 'growth potential, the relationship, speed of service',
  aspects: ['strength', 'stress-test', 'assets', 'equity', 'protection',
            'financial-strength', 'underwriting', 'resilience'],

  scenes: [
    'Fortress cross-section showing walls, foundation, moat, and watchtower',
    'Castle gate with portcullis being inspected by an engineer',
    'Battlement walkway with observation instruments',
  ],

  parts: [
    { name: 'outer-wall', description: 'Total assets = the main defensive wall, thickness represents asset base', kit: 'extrude', recipe: 'Thick wall segments with crenellations on top. Thickness varies with asset strength', tone: 'mid' },
    { name: 'foundation', description: 'Equity = the deep stone foundation visible in cross-section', kit: 'extrude', recipe: 'Wide slab below ground level, deeper than the wall is tall. The stronger the equity, the deeper', tone: 'lo' },
    { name: 'moat', description: 'Insurance and guarantees = water barrier around the fortress', kit: 'extrude + cylinder', recipe: 'Channel around the base with blue water disc. Drawbridge over it', tone: 'mid' },
    { name: 'drawbridge', description: 'Access to capital = the controlled entry point', kit: 'extrude', recipe: 'Hinged slab that lowers over the moat. Chains (tube) to the gatehouse', tone: 'hi' },
    { name: 'portcullis', description: 'Covenants and conditions = the iron gate that can drop to protect', kit: 'extrude', recipe: 'Grid of vertical and horizontal bars in the gateway. Can be raised (approved) or dropped (restricted)', tone: 'hi' },
    { name: 'watchtower', description: 'Ongoing monitoring = the highest point for surveillance', kit: 'extrude + cylinder', recipe: 'Tall tower at a corner with a small window and flag. The monitoring/early warning system', tone: 'hi' },
    { name: 'keep', description: 'Core business / primary collateral = the strongest inner building', kit: 'extrude', recipe: 'Central fortified building, tallest structure. The thing being protected', tone: 'lit' },
    { name: 'siege-engine', description: 'Stress test scenario = the threat being defended against', kit: 'extrude + tube', recipe: 'Catapult or battering ram outside the walls. Represents the adverse scenario', tone: 'faint' },
    { name: 'engineer-with-plumb', description: 'The underwriter = inspector checking the walls with a plumb line', kit: 'tube + lathe', recipe: 'Plumb line (tube with weight) held against the wall. Measuring trueness', tone: 'mid' },
    { name: 'flag', description: 'Rating / status = flag flying from the keep showing current state', kit: 'tube + extrude', recipe: 'Pole (tube) with cloth (thin slab). Color indicates: green = strong, yellow = adequate, red = weak', tone: 'hi' },
  ],

  materials: {
    palette: 'Fortress stone: wall grey (#8a8a7a), foundation dark (#4a4a40), moat blue (#3a6a8a), iron (#5a5a60), banner red (#a03020), keep cream (#d4c8a8), grass green (#5a7a3a)',
    accent: 'Banner colors for status, iron for mechanisms, warm stone for the keep',
    texture: 'Cut stone blocks, rough mortar, hammered iron, still water, waving cloth',
    note: 'Medieval solidity. Every surface is hand-built and heavy. The fortress has stood for centuries',
  },

  antiPatterns: [
    'Fantasy or fairy-tale castle (this is functional fortification)',
    'Ruins or damage (the fortress should be intact and strong)',
    'Modern security equipment (use medieval engineering)',
  ],

  defaultStyle: 'hatch',
};

// Register all 6 underwriting metaphors
for (const d of [canalLocks, assayOffice, medicalExam, greenhouse, vaultScales, fortress]) {
  registerDomain(d);
}

export { canalLocks, assayOffice, medicalExam, greenhouse, vaultScales, fortress };
export default { canalLocks, assayOffice, medicalExam, greenhouse, vaultScales, fortress };
