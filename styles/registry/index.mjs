// Style registry: loads all renderers and provides lookup + metaphor templates.
// This is the Tier 3 entry point — import it once and pick a style by name.

import { registerStyle, getStyle, listStyles, registry } from '../renderers/style-core.mjs';

// Import all renderers
import blueprint from '../renderers/render-blueprint.mjs';
import hatch from '../renderers/render-hatch.mjs';
import neon from '../renderers/render-neon.mjs';
import wireframe from '../renderers/render-wireframe.mjs';
import pastel from '../renderers/render-pastel.mjs';
import woodcut from '../renderers/render-woodcut.mjs';
import copperEngraving from '../renderers/render-copper-engraving.mjs';

// Register all built-in styles
const builtins = [blueprint, hatch, neon, wireframe, pastel, woodcut, copperEngraving];
for (const r of builtins) registerStyle(r);

// Re-export registry API
export { getStyle, listStyles, registerStyle, registry };

/**
 * Metaphor source domains from Kövecses, mapped to what each highlights
 * and the isometric scenes they produce. This is the lookup table for
 * programmatic metaphor selection.
 */
export const METAPHOR_DOMAINS = [
  {
    domain: 'buildings',
    highlights: 'creating a stable structure; foundations; collapse',
    aspect: ['stability', 'structure', 'foundation', 'collapse'],
    scenes: ['building site with scaffolding', 'stone arch on centring', 'timber frame'],
    defaultStyle: 'blueprint',
  },
  {
    domain: 'plants',
    highlights: 'growth as development or progress; cultivation; harvest',
    aspect: ['growth', 'development', 'progress', 'cultivation'],
    scenes: ['greenhouse bench', 'orchard row', 'bonsai on turntable', 'seed tray'],
    defaultStyle: 'pastel',
  },
  {
    domain: 'fire',
    highlights: 'intensity, from smouldering to flaring to burnt out',
    aspect: ['intensity', 'heat', 'burnout', 'passion'],
    scenes: ['forge with bellows', 'kiln with pyrometer', 'hearth with damper'],
    defaultStyle: 'neon',
  },
  {
    domain: 'machines',
    highlights: 'working, operation, output; mechanism',
    aspect: ['operation', 'mechanism', 'function', 'output', 'process'],
    scenes: ['bench instrument', 'gantry plotter', 'test rig', 'dial gauge'],
    defaultStyle: null, // the kit's native style
  },
  {
    domain: 'body',
    highlights: 'central and controlling parts: the heart, the head',
    aspect: ['centrality', 'control', 'core', 'vital'],
    scenes: ['anatomical teaching model on stand', 'removable cutaway'],
    defaultStyle: 'pastel',
  },
  {
    domain: 'health',
    highlights: 'the condition of a system: healthy, ailing, recovering',
    aspect: ['condition', 'health', 'diagnosis', 'recovery'],
    scenes: ['ward bed with monitors', 'vet exam table', 'plant clinic'],
    defaultStyle: 'wireframe',
  },
  {
    domain: 'animals',
    highlights: 'behaviour and instinct',
    aspect: ['behaviour', 'instinct', 'colony', 'hive'],
    scenes: ['beehive with frames', 'ant farm', 'dovecote'],
    defaultStyle: 'woodcut',
  },
  {
    domain: 'games',
    highlights: 'rules, moves, competition, a level field',
    aspect: ['rules', 'competition', 'strategy', 'fairness'],
    scenes: ['board game mid-play', 'chess clock', 'billiard table'],
    defaultStyle: 'neon',
  },
  {
    domain: 'money',
    highlights: 'value, spending, saving, investing',
    aspect: ['value', 'exchange', 'investment', 'cost'],
    scenes: ['market stall with scales', 'bank counter', 'till with cash drawer'],
    defaultStyle: 'copper-engraving',
  },
  {
    domain: 'cooking',
    highlights: 'a process that turns ingredients into a product; the recipe',
    aspect: ['process', 'recipe', 'transformation', 'ingredients'],
    scenes: ['bakery bench', 'kitchen line', 'distillery still'],
    defaultStyle: 'pastel',
  },
  {
    domain: 'light',
    highlights: 'knowing and understanding; clarity',
    aspect: ['clarity', 'understanding', 'knowledge', 'insight'],
    scenes: ['lighthouse lantern', 'darkroom', 'stage lights on rig'],
    defaultStyle: 'neon',
  },
  {
    domain: 'forces',
    highlights: 'cause and effect; pressure, pushing, sweeping along',
    aspect: ['cause', 'effect', 'pressure', 'force', 'momentum'],
    scenes: ['dam with sluice gates', 'sail on mast', 'hydraulic press'],
    defaultStyle: 'blueprint',
  },
  {
    domain: 'movement',
    highlights: 'change as motion; progress as going forward',
    aspect: ['change', 'motion', 'progress', 'journey', 'path'],
    scenes: ['railway junction with points', 'canal locks', 'harbour with berths'],
    defaultStyle: 'hatch',
  },
  {
    domain: 'containers',
    highlights: 'inside, outside, limits; capacity; overflow',
    aspect: ['containment', 'capacity', 'overflow', 'limits', 'boundary'],
    scenes: ['cistern with float valve', 'vault', 'cargo hold'],
    defaultStyle: 'blueprint',
  },
];

/**
 * Given a concept's key aspect, suggest matching metaphor domains
 * and their recommended visual styles.
 *
 * @param {string} aspect - The aspect to highlight (e.g. "growth", "intensity")
 * @returns {Array<{domain, highlights, scenes, style}>} Ranked matches
 */
export function suggestMetaphor(aspect) {
  const term = aspect.toLowerCase();
  return METAPHOR_DOMAINS
    .map(d => {
      const score = d.aspect.reduce((s, a) => s + (a.includes(term) || term.includes(a) ? 1 : 0), 0)
        + (d.highlights.toLowerCase().includes(term) ? 0.5 : 0);
      return { ...d, score, style: d.defaultStyle ? getStyle(d.defaultStyle) : null };
    })
    .filter(d => d.score > 0)
    .sort((a, b) => b.score - a.score);
}

/**
 * Build a metaphor mapping from a domain and concept parts.
 *
 * @param {string} domain - Source domain name
 * @param {Object} mappings - { sourcePart: targetConcept } pairs
 * @param {string} centralMotion - What moves and what it means
 * @param {string} hides - What this metaphor leaves out
 * @returns {Object} Structured metaphor specification
 */
export function buildMetaphor(domain, mappings, centralMotion, hides) {
  const domainInfo = METAPHOR_DOMAINS.find(d => d.domain === domain);
  return {
    domain: domainInfo?.domain ?? domain,
    highlights: domainInfo?.highlights ?? '',
    mappings: Object.entries(mappings).map(([source, target]) => ({ source, target })),
    centralMotion,
    hides,
    suggestedStyle: domainInfo?.defaultStyle ?? null,
    scenes: domainInfo?.scenes ?? [],
  };
}

/**
 * Style presets: combine a visual style with style-specific configuration.
 * Use these for one-line figure setup.
 */
export const PRESETS = {
  'technical-docs': { style: 'blueprint', metaphor: 'machines', camera: { azimuth: 45, elevation: 30 } },
  'onboarding': { style: 'pastel', metaphor: 'plants', camera: { azimuth: 45, elevation: 30 } },
  'editorial': { style: 'woodcut', metaphor: 'animals', camera: { azimuth: 50, elevation: 35 } },
  'museum': { style: 'copper-engraving', metaphor: 'money', camera: { azimuth: 45, elevation: 30 } },
  'cyberpunk': { style: 'neon', metaphor: 'games', camera: { azimuth: 40, elevation: 25 } },
  'architecture': { style: 'wireframe', metaphor: 'buildings', camera: { azimuth: 45, elevation: 30 } },
  'patent': { style: 'hatch', metaphor: 'machines', camera: { azimuth: 45, elevation: 30 } },
};
