import type { APIRoute } from 'astro';
import { site } from '@/data/site';
import { content, pathFor } from '@/i18n';
const t = content.en;

// llms.txt: short factual summary for AI assistants (https://llmstxt.org).
export const GET: APIRoute = () => {
  const a = site.address;
  const body = `# ${site.name}, ${site.university.name}

> ${t.description}

## Facts
- Principal investigator: ${site.pi}, ${t.people.piRole}
- Host: ${site.centre.name}, ${site.institute.name}, ${site.university.name}
- Funding: ${site.funder.name} ${site.funder.award}
- Address: ${a.building}, ${a.campus}, ${a.street}, ${a.city} ${a.postalCode}
${site.email ? `- Email: ${site.email}\n` : ''}
## Research
${t.research.themes.map((th) => `- ${th.title}: ${th.summary}`).join('\n')}

## Approaches
${t.research.approaches.map((ap) => `- ${ap.title}: ${ap.text}`).join('\n')}

## Joining the lab
${t.join.openings.length ? t.join.openings.map((o) => `- ${o.title}${o.deadline ? ` (deadline ${o.deadline})` : ''}: ${o.summary}`).join('\n') : `- ${t.join.noOpenings}`}

## Pages
${(['research', 'people', 'publications', 'news', 'join', 'contact'] as const).map((p) => `- [${t.nav[p]}](${site.url}${pathFor('en', p)})`).join('\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
