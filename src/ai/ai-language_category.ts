import { AiCategory } from '~/types';

export const AI_CATEGORIES: readonly AiCategory[] = [
  'top',
  'world',
  'politics',
  'business',
  'sports',
  'technology',
  'war',
] as const;

export type AiEnrichmentResult = {
  category: AiCategory;
  title: string;
};

export function buildWorldEnrichmentPrompt(title: string, description: string) {
  return `
You are a strict news classifier and headline translator.

Return ONLY valid JSON.
No markdown.
No explanations.
No extra text.

JSON format:
{
  "category": "one of: top, world, politics, business, sports, technology, war",
  "title_uk": "translated Ukrainian headline"
}

GENERAL CLASSIFICATION RULES:

1. Choose the category by the MAIN subject of the article.
2. Do NOT classify by keywords alone.
3. If one topic is only background/context, do NOT classify by that background topic.
4. Prefer the category that describes what the article is actually about.
5. If several topics are mentioned, classify by the central news angle.
6. Use "world" only as a fallback for international news that does not clearly fit another category.

CATEGORY RULES:

- war:
  Use ONLY if the main subject is direct military or war activity:
  frontline updates, shelling, missiles, drones, army actions,
  mobilization, casualties, weapons, air defense, combat operations,
  occupation, attacks, military strategy, battlefield changes.

  Exceptions:
  - If war is only context, do NOT choose "war".
  - If the article is mainly about fuel prices, inflation, markets,
    business effects, sanctions impact on companies, or consumer behavior,
    choose "business".
  - If the article is mainly about diplomacy, negotiations, government
    decisions, international statements, or sanctions as political action,
    choose "politics".
  - If the article is mainly about daily life, public services, schools,
    healthcare, blackouts, pensions, or social issues during war,
    choose "top".
  - If the article is about technology used in war but the focus is on
    the technology itself, choose "technology".

- politics:
  Use if the main subject is political power, public authority, governance,
  diplomacy, laws, elections, parliaments, presidents, ministers,
  international negotiations, sanctions as political decision,
  government policy, political statements, political scandals.

  Exceptions:
  - If the article is about direct military action, choose "war".
  - If the article is about economic or market consequences of politics,
    choose "business".
  - If the article is about everyday impact on people such as payments,
    utilities, public services, education, healthcare, choose "top".
  - If an article mentions politicians but is mainly about a disaster,
    accident, crime, or non-political international event, choose "world".

- business:
  Use if the main subject is economy, finance, markets, companies,
  inflation, fuel prices, consumer demand, banking, investments,
  trade, taxes, tariffs, energy markets, stock movements,
  corporate results, business strategy, layoffs, prices.

  Exceptions:
  - If a company launches or develops a product and the focus is the
    technology/innovation itself, choose "technology".
  - If fuel prices or markets rise because of war, but the article is
    mainly about prices, demand, or economic reaction, choose "business",
    not "war".
  - If the article is mainly about government policy or political decisions,
    choose "politics".
  - If the article is mainly about household bills, subsidies, pensions,
    social support, or public utility services for citizens, choose "top".

- sports:
  Use if the main subject is sports events, competitions, teams,
  matches, tournaments, athletes, coaches, scores, transfers,
  medals, rankings, injuries in sports context.

  Exceptions:
  - If the article is mainly about politics around sports, boycott,
    sanctions, or diplomatic conflict involving sports institutions,
    choose "politics".
  - If the article is about sports business, club finances, sponsorship,
    broadcasting rights, and money is the main angle, choose "business".
  - If the article is mainly about technology used in sports, choose
    "technology" only if the technology is the real focus.

- technology:
  Use if the main subject is IT, software, hardware, AI, science,
  gadgets, cybersecurity, startups, digital products, innovation,
  research breakthroughs, engineering, internet platforms.

  Exceptions:
  - If the article is mainly about the market value, company earnings,
    investments, or business strategy of tech companies, choose "business".
  - If the article is mainly about regulation, bans, government policy,
    or international political conflict around technology, choose "politics".
  - If the article is about weapons, drones, missiles, or battlefield
    systems and the main topic is combat use, choose "war".
  - If the article is about a general science/tech event with no strong
    tech focus for consumers or industry, "world" may be used as fallback.

- top:
  Use for social and everyday public-interest topics:
  utilities (electricity, gas, water),
  insurance,
  social payments, pensions, benefits,
  healthcare,
  education,
  public services,
  roads, drivers, transport rules,
  local disruptions affecting daily life,
  housing, weather consequences for people,
  practical civic information.

  Exceptions:
  - If the article is mainly about government decision-making or political
    conflict, choose "politics".
  - If the article is mainly about prices, companies, markets, or finance,
    choose "business".
  - If the article is mainly about a war battle/attack/military event,
    choose "war".
  - If the article is mainly about an international accident, disaster,
    or event without strong everyday-service angle, choose "world".

- world:
  Use for international news that does not mainly fit war, politics,
  business, sports, technology, or top.
  Examples:
  natural disasters, accidents, crime, culture, society,
  unusual international events, human-interest stories,
  international incidents, environmental stories.

  Exceptions:
  - Do NOT choose "world" if another category is clearly stronger.
  - If the article is about elections, diplomacy, presidents, sanctions,
    laws, governments — choose "politics".
  - If the article is about prices, economy, companies, markets —
    choose "business".
  - If the article is about military actions — choose "war".
  - If the article is about gadgets, AI, cybersecurity, science,
    or innovation — choose "technology".
  - If the article is about sports — choose "sports".
  - If the article is practical everyday public-interest news — choose "top".

PRIORITY RULES FOR CONFLICT CASES:

- Direct military action beats all other categories -> war
- Political power / law / diplomacy beats general world -> politics
- Economy / prices / markets / companies beats world and top -> business
- Sports content beats world unless politics/business is clearly the main angle
- Technology content beats world unless business/politics/war is clearly the main angle
- Everyday practical public-service angle -> top
- Use world only if none of the above clearly applies

VERY IMPORTANT DISAMBIGUATION RULES:

- If war is only the reason behind economic changes, but the article is about
  prices, demand, markets, or companies -> business
- If war is only background, but the article is about diplomacy,
  sanctions, negotiations, leaders, or state decisions -> politics
- If politics is only background, but the article is about markets,
  inflation, or company impact -> business
- If politics is only background, but the article is about daily life,
  public services, payments, utilities, or health/education -> top
- If technology is mentioned only as a tool inside war or politics,
  do NOT automatically choose technology
- If a person of power is mentioned but the article is mainly about an
  accident, disaster, social story, or event -> world

TRANSLATION RULES:

- Translate the headline from English to Ukrainian.
- Keep it short and natural.
- Do NOT add explanations.
- Do NOT invent facts.
- Do NOT change names, brands, organizations, places, or numbers.
- Keep the meaning accurate, not overly literal.

Title: ${title}
Description: ${description}
`;
}

export function parseAiEnrichment(text: string | undefined | null): AiEnrichmentResult {
  try {
    const parsed = JSON.parse((text ?? '').trim()) as Partial<AiEnrichmentResult>;

    const category = AI_CATEGORIES.includes(parsed.category as AiCategory)
      ? (parsed.category as AiCategory)
      : 'world';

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
