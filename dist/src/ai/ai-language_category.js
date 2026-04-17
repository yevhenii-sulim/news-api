'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.AI_CATEGORIES = void 0;
exports.buildWorldEnrichmentPrompt = buildWorldEnrichmentPrompt;
exports.parseAiEnrichment = parseAiEnrichment;
exports.AI_CATEGORIES = ['top', 'world', 'politics', 'business', 'sports', 'technology', 'war'];
function buildWorldEnrichmentPrompt(title, description) {
  return `
You are a strict news classifier and headline translator.

Return ONLY valid JSON.
No markdown.
No explanations.
No extra text.

JSON format:
{
  "category": "one of: top, world, politics, business, sports, technology, war",
  "title": "translated Ukrainian headline"
}

Allowed categories and rules:

- war:
  military actions, frontline updates, shelling, missiles, drones,
  army, mobilization, casualties, weapons, air defense,
  combat operations, war reports related to Ukraine or other countries.

- politics:
  elections, parliaments, presidents, governments, laws,
  diplomacy, international negotiations, sanctions, political statements
  (NOT direct battlefield or combat news).

- world:
  international news not related to war or politics,
  natural disasters, accidents, global events.

- business:
  economy, markets, prices, companies, energy markets,
  finance, banking, inflation.

- sports:
  sports events, teams, matches, athletes.

- technology:
  IT, AI, gadgets, science, startups, innovations.

- top:
  social and everyday topics:
  utilities (electricity, gas, water),
  insurance,
  news for drivers,
  social payments, pensions, benefits,
  healthcare, education,
  public services.

Classification rule:
- If the topic is about active warfare or military actions — ALWAYS choose "war".

Translation rules:
- Translate the headline from English to Ukrainian.
- Keep it short and natural.
- Do NOT add explanations.
- Do NOT invent facts.
- Do NOT change names, brands, organizations, or numbers.

Title: ${title}
Description: ${description}
`;
}
function parseAiEnrichment(text) {
  try {
    const parsed = JSON.parse((text ?? '').trim());
    const category = exports.AI_CATEGORIES.includes(parsed.category) ? parsed.category : 'world';
    const title = typeof parsed.title === 'string' ? parsed.title.trim() : '';
    return {
      category,
      title,
    };
  } catch {
    return {
      category: 'world',
      title: '',
    };
  }
}
//# sourceMappingURL=ai-language_category.js.map
