import { en, type Content } from './en';
import edits from '../content/lab.json';

// English only for now. To add a language: add xx.ts (typed as Content), a locale here, slugs, and a content file.
export const locales = ['en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

type Editable = Partial<typeof edits>;

/** Text the lab edits in the CMS (/admin) lives in src/content/lab.json and overrides the defaults in en.ts. */
function withEdits(base: Content, e: Editable): Content {
  return {
    ...base,
    home: { ...base.home, lead: e.homeLead ?? base.home.lead, newLabText: e.newLabText ?? base.home.newLabText },
    research: {
      ...base.research,
      intro: e.researchIntro ?? base.research.intro,
      themes: e.themes ?? base.research.themes,
      approaches: e.approaches ?? base.research.approaches,
    },
    people: {
      ...base.people,
      piBio: e.piBio ?? base.people.piBio,
      team: e.team ?? base.people.team,
      alumni: e.alumni ?? base.people.alumni,
    },
    publications: { ...base.publications, items: e.publications ?? base.publications.items },
    news: { ...base.news, items: e.news ?? base.news.items },
    join: { ...base.join, openings: e.openings ?? base.join.openings, noOpenings: e.noOpenings ?? base.join.noOpenings },
  };
}

export const content: Record<Locale, Content> = { en: withEdits(en, edits as Editable) };

export const pages = ['home', 'research', 'people', 'publications', 'news', 'join', 'contact', 'privacy'] as const;
export type PageKey = (typeof pages)[number];

const slugs: Record<Locale, Record<PageKey, string>> = {
  en: { home: '', research: 'research', people: 'people', publications: 'publications', news: 'news', join: 'join', contact: 'contact', privacy: 'privacy' },
};

/** Path without trailing slash (except root), e.g. /research. The only way to build internal links. */
export function pathFor(locale: Locale, page: PageKey): string {
  const parts = [locale === defaultLocale ? '' : locale, slugs[locale][page]].filter(Boolean);
  return '/' + parts.join('/');
}

/** All routes for getStaticPaths: path = undefined for the home page. */
export function allRoutes() {
  return locales.flatMap((locale) =>
    pages.map((page) => {
      const p = pathFor(locale, page).slice(1);
      return { params: { path: p || undefined }, props: { locale, page } };
    }),
  );
}

export function localeFromPath(pathname: string): Locale {
  const first = pathname.split('/')[1];
  return (locales as readonly string[]).includes(first) ? (first as Locale) : defaultLocale;
}

export const navOrder: PageKey[] = ['research', 'people', 'publications', 'news', 'join', 'contact'];
export type { Content };
