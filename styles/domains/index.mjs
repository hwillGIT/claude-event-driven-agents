// Domain registry: loads all domain vocabularies and provides lookup.
// Import this once to get access to all domains via suggestDomain().

import {
  registerDomain,
  getDomain,
  listDomains,
  suggestDomain,
  DOMAIN_TAXONOMY,
  domains,
} from './domain-core.mjs';

// Import all domain vocabularies (each self-registers on import)
import './domain-garden.mjs';
import './domain-kitchen.mjs';
import './domain-ocean.mjs';
import './domain-city.mjs';
import './domain-library.mjs';
import './domain-farm.mjs';
import './domain-classroom.mjs';
import './domain-journey.mjs';
import './domain-iceberg.mjs';
import './domain-market.mjs';

// Industry-specific domains
import './industry/index.mjs';

// Re-export the API
export {
  getDomain,
  listDomains,
  suggestDomain,
  registerDomain,
  DOMAIN_TAXONOMY,
  domains,
};

/**
 * Find the best domain + style combination for a concept.
 * Returns the top match with its recommended visual style.
 */
export function recommend(aspect) {
  const matches = suggestDomain(aspect);
  if (!matches.length) return null;
  const top = matches[0];
  return {
    domain: top.name,
    label: top.label,
    highlights: top.highlights,
    scenes: top.scenes,
    partsCount: top.parts?.length ?? 0,
    style: top.defaultStyle,
    palette: top.materials?.palette,
  };
}
