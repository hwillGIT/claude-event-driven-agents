// Kitchen / Cooking domain vocabulary
// Source: Kövecses "cooking/food" domain + culinary illustration tradition
// Highlights: transformation, process, ingredients, recipe, timing, heat

import { registerDomain } from './domain-core.mjs';

const domain = {
  name: 'kitchen',
  label: 'Kitchen & Cooking',
  description: 'A kitchen counter, bakery bench, or prep station where ingredients are transformed into something new',
  highlights: 'transformation of raw material into product; recipes and process; timing and heat; combining ingredients',
  hides: 'scale, distribution, competition',
  aspects: ['transformation', 'recipe', 'process', 'ingredients', 'combination',
            'preparation', 'timing', 'heat', 'mixing', 'baking', 'fermentation'],

  scenes: [
    'Kitchen prep station with cutting board, knife, bowls and ingredients',
    'Bakery bench with dough, scales, flour and a proving basket',
    'Spice rack with labeled jars and a mortar and pestle',
    'Stovetop with pots at different stages of cooking',
    'Fermentation station with jars, airlocks and a thermometer',
    'Pasta station with roller, cutter and drying rack',
    'Tea ceremony table with kettle, pot, cups and timer',
    'Cocktail bar with shaker, bottles, ice and garnish',
  ],

  parts: [
    // --- Surface and structure ---
    {
      name: 'counter-top',
      description: 'Wooden or marble counter — the working surface',
      kit: 'slabOf',
      recipe: 'Wide slab (w:140, d:60, h:5, r:2) with rounded front edge. Bevel 0.8. For marble: lighter top with faint vein lines. For wood: mid tone with grain lines',
      tone: 'mid',
    },
    {
      name: 'cutting-board',
      description: 'Wooden board on the counter — a workspace within the workspace',
      kit: 'slabOf',
      recipe: 'Slab (w:40, d:28, h:2, r:3) set on counter. End grain pattern: grid of faint dots on top face. Handle groove: small plan outline inset at one end',
      tone: 'mid',
      variants: ['round-board (circle ring, r:16, h:2)'],
    },
    {
      name: 'mixing-bowl',
      description: 'Ceramic bowl — a container where things are combined',
      kit: 'lathe',
      recipe: 'Profile: hemisphere (r:14 at rim, depth 10). Rim: slight outward flare. Interior visible from above. Can contain: a disc of "batter" (flat cylinder inside, tone varies by contents)',
      tone: 'mid',
      variants: ['small-bowl (r:8)', 'tall-bowl (r:10, depth:14)'],
    },
    {
      name: 'pot-on-burner',
      description: 'Cooking pot on a heat source — represents active processing or computation',
      kit: 'lathe + cylinder',
      recipe: 'Pot: lathe cylinder (r:10, h:12) with flared rim and two handle stubs (small slabs at sides). Lid: disc (r:10, h:1) with knob (small cylinder r:1.5, h:2). Burner: flat cylinder underneath (r:11, h:1). Steam: optional WebGL wisps',
      tone: 'mid',
    },
    {
      name: 'knife',
      description: 'Chef knife — a tool that divides, separates, or refines',
      kit: 'extrude',
      recipe: 'Blade: very thin extruded triangle (w:24, d:4, h:0.4). Handle: small slab (w:10, d:3, h:2, r:1) with two rivet dots. Lying flat or in a block',
      tone: 'hi',
    },
    {
      name: 'measuring-cup',
      description: 'Graduated cup — represents quantified input or precise dosing',
      kit: 'lathe',
      recipe: 'Truncated cone (r:5 bottom, r:7 top, h:10). Side ticks at intervals (sideTicks). Handle: tube arc on one side. Transparent feel: lighter fill',
      tone: 'mid',
    },
    {
      name: 'scale',
      description: 'Kitchen scale — represents measurement, balance, or proportioning',
      kit: 'cylinder + slabOf',
      recipe: 'Base: cylinder (r:10, h:3). Platform: disc on top (r:8, h:0.5). Display: small slab with faceText showing weight. The lit accent when measuring is the subject',
      tone: 'hi',
    },
    {
      name: 'jar',
      description: 'Glass jar with lid — a sealed container for preserving or storing',
      kit: 'lathe',
      recipe: 'Body: cylinder profile with slight waist (r:5 at base, r:5.5 at middle, r:5 at shoulder, r:3.5 at neck). Lid: disc (r:4, h:1.5). Contents visible: flat disc of color inside. Label: faceText on front',
      tone: 'mid',
      variants: ['tall-jar (h:16)', 'wide-jar (r:7, h:10)', 'spice-jar (r:3, h:7)'],
    },
    {
      name: 'spice-rack',
      description: 'Tiered shelf with labeled jars — represents a library or catalog of ingredients',
      kit: 'slabOf + lathe',
      recipe: 'Three shelf slabs (w:50, d:8, h:1) stacked with spacer cylinders. Each shelf holds 4-5 small jars with label text. Back panel: tall slab',
      tone: 'lo',
    },

    // --- Process tools ---
    {
      name: 'mortar-and-pestle',
      description: 'Grinding tool — represents breaking down or analyzing raw material',
      kit: 'lathe',
      recipe: 'Mortar: lathe bowl (r:7, depth:5, wall:2). Pestle: lathe rod (r:1.5, h:12) with rounded end, resting in mortar at an angle',
      tone: 'mid',
    },
    {
      name: 'sieve',
      description: 'Mesh strainer — represents filtering, separating, or validating',
      kit: 'lathe + lineSvg',
      recipe: 'Ring: lathe torus (r:8, tube r:0.6). Mesh: grid of fine lines inside the ring (tone faint). Handle: tube stub',
      tone: 'mid',
    },
    {
      name: 'timer',
      description: 'Kitchen timer — represents a deadline, timeout, or schedule',
      kit: 'cylinder + radialTicks',
      recipe: 'Body: cylinder (r:6, h:3). Face: radialTicks around the top, with a pointer line. Knob on top: small cylinder. The lit accent when time is the subject',
      tone: 'hi',
    },
    {
      name: 'rolling-pin',
      description: 'Rolling pin — represents flattening, simplifying, or normalizing',
      kit: 'lathe',
      recipe: 'Central barrel: lathe cylinder (r:3, h:24) with slightly convex profile. Handles: smaller cylinders (r:1.5, h:5) at each end',
      tone: 'mid',
    },
    {
      name: 'oven',
      description: 'Oven with window — represents a black-box process with visible output',
      kit: 'extrude + slabOf',
      recipe: 'Box (w:30, d:24, h:24). Door: slab on front face with window (small plan outline). Handle: tube across door top. Interior glow: optional WebGL warm light through window. Temperature dial on side',
      tone: 'lo',
    },
    {
      name: 'ingredient-pile',
      description: 'Small heap of flour, sugar, or spice — represents raw input data',
      kit: 'lathe',
      recipe: 'Shallow cone (r:8, h:3) on counter. Soft profile (smooth knots). Tone varies by ingredient: white for flour, golden for sugar, dark for spice',
      tone: 'lo',
    },
    {
      name: 'recipe-card',
      description: 'Written recipe on a stand — represents a specification or configuration',
      kit: 'extrude',
      recipe: 'Thin slab (w:14, d:0.3, h:18) in a small wire stand (tube V-shape). FaceText with recipe steps. Propped up at the back of the counter',
      tone: 'lo',
    },
  ],

  materials: {
    palette: 'Warm and appetizing: butcher block (#b89a6a), cream (#f5ede0), copper (#c08050), ceramic white (#f0f0ea), olive (#6a7a40), tomato red (#c84030)',
    accent: 'Copper for tools, warm wood for surfaces, bright produce colors for the subject',
    texture: 'Wood grain on boards and counter, smooth on ceramic, matte on cast iron',
    note: 'Warm, inviting, slightly rustic. Copper and wood dominate. No stainless steel unless the scene is a professional kitchen',
  },

  antiPatterns: [
    'Stainless steel everywhere (use wood, ceramic, copper for warmth)',
    'Perfectly arranged mise en place (a working kitchen has some controlled chaos)',
    'Industrial food processing equipment (this is a home or artisan kitchen)',
    'Digital displays (use analog dials, thermometers, hourglasses)',
    'Empty surfaces (always show ingredients in progress)',
  ],

  defaultStyle: 'pastel',
};

registerDomain(domain);
export default domain;
