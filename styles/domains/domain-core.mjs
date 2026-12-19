// Domain vocabulary system for the Anatomy isometric kit.
//
// Each domain module provides a parts vocabulary — recipes for building
// real-world objects from that domain using the kit's existing geometry
// primitives (extrude, slabOf, cylinder, lathe, tube).
//
// The domain system expands the Anatomy kit beyond its native industrial
// aesthetic into 16 source domains drawn from:
// - Kövecses's conceptual metaphor theory (13 domains)
// - National Geographic's editorial categories (7 themes)
// - Infographic visual metaphor patterns (iceberg, tree, river, etc.)
//
// Each domain exports: name, label, description, highlights (what it
// conveys), scenes (buildable isometric objects), parts (recipes),
// materials (palette guidance), and anti-patterns.

/**
 * @typedef {Object} PartRecipe
 * @property {string} name        - Part name (e.g., "terracotta-pot")
 * @property {string} description - What it is and what it represents
 * @property {string} kit         - Which kit function builds it (extrude, lathe, tube, etc.)
 * @property {string} recipe      - Pseudocode or parameters for building
 * @property {string} tone        - Default tone (lo, mid, hi, lit)
 * @property {string[]} [variants] - Named variations
 */

/**
 * @typedef {Object} DomainVocabulary
 * @property {string} name
 * @property {string} label
 * @property {string} description
 * @property {string} highlights     - What aspect this domain conveys (Kövecses)
 * @property {string} hides          - What this domain leaves out
 * @property {string[]} aspects      - Keywords that trigger this domain
 * @property {string[]} scenes       - Buildable isometric scenes
 * @property {PartRecipe[]} parts    - Parts vocabulary with recipes
 * @property {Object} materials      - Palette and material guidance
 * @property {string[]} antiPatterns - What NOT to do
 * @property {string} [defaultStyle] - Recommended renderer style
 */

const domains = new Map();

export function registerDomain(domain) {
  domains.set(domain.name, domain);
}

export function getDomain(name) {
  return domains.get(name);
}

export function listDomains() {
  return [...domains.values()].map(d => ({
    name: d.name,
    label: d.label,
    highlights: d.highlights,
    aspects: d.aspects,
  }));
}

/**
 * Suggest domains by concept aspect keyword.
 * Returns ranked matches with scores.
 */
export function suggestDomain(aspect) {
  const term = aspect.toLowerCase();
  return [...domains.values()]
    .map(d => {
      const score =
        d.aspects.reduce((s, a) => s + (a.includes(term) || term.includes(a) ? 1 : 0), 0)
        + (d.highlights.toLowerCase().includes(term) ? 0.5 : 0)
        + (d.description.toLowerCase().includes(term) ? 0.25 : 0);
      return { ...d, score };
    })
    .filter(d => d.score > 0)
    .sort((a, b) => b.score - a.score);
}

/**
 * The 16 domain categories organized by world.
 * This is the master taxonomy.
 */
export const DOMAIN_TAXONOMY = {
  natural: {
    label: 'Natural World',
    domains: ['garden', 'ocean', 'geological', 'weather', 'forest'],
  },
  human: {
    label: 'Human World',
    domains: ['kitchen', 'market', 'library', 'workshop', 'classroom'],
  },
  built: {
    label: 'Built World',
    domains: ['city', 'architecture', 'farm'],
  },
  abstract: {
    label: 'Archetypal Patterns',
    domains: ['journey', 'iceberg', 'river'],
  },
};

export { domains };
