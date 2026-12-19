// Industry domain registry: loads all industry-specific vocabularies.
// These provide domain knowledge for specific business verticals,
// complementing the metaphor domains (garden, ocean, etc.) that
// provide visual language from everyday life.

// Import all industry domains (each self-registers on import)
const modules = [
  './industry-finance.mjs',
  './industry-healthcare.mjs',
  './industry-automotive.mjs',
  './industry-legal.mjs',
  './industry-tech.mjs',
  './industry-retail.mjs',
  './industry-underwriting.mjs',
  './industry-accounting.mjs',
];

for (const path of modules) {
  await import(path);
}
