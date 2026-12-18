import { site } from './site';
import { content } from '@/i18n';

/** schema.org graph for the lab, its PI and parent organisations. Stable @ids. */
export function baseGraph(ogImageUrl: string) {
  const t = content.en;
  const a = site.address;
  const sameAs = Object.values(site.profiles).filter(Boolean);
  return [
    {
      '@type': ['Organization', 'ResearchOrganization'],
      '@id': `${site.url}/#lab`,
      name: site.name,
      url: `${site.url}/`,
      logo: `${site.url}/apple-touch-icon.png`,
      image: ogImageUrl,
      description: t.description,
      ...(site.email ? { email: site.email } : {}),
      address: {
        '@type': 'PostalAddress',
        streetAddress: `${a.building}, ${a.campus}, ${a.street}`,
        addressLocality: a.city,
        postalCode: a.postalCode,
        addressCountry: a.country,
      },
      parentOrganization: {
        '@type': 'ResearchOrganization',
        name: site.centre.name,
        url: site.centre.url,
        parentOrganization: {
          '@type': 'ResearchOrganization',
          name: site.institute.name,
          url: site.institute.url,
          parentOrganization: { '@type': 'CollegeOrUniversity', name: site.university.name, url: site.university.url },
        },
      },
      funder: { '@type': 'Organization', name: site.funder.name, url: site.funder.url },
      founder: { '@id': `${site.url}/#pi` },
      knowsAbout: ['Structural biology', 'Cryo-electron microscopy', 'Immunology', 'Immune cell signalling', 'Molecular biology', 'Inflammation'],
    },
    {
      '@type': 'Person',
      '@id': `${site.url}/#pi`,
      name: site.pi,
      jobTitle: t.people.piRole,
      worksFor: { '@id': `${site.url}/#lab` },
      affiliation: { '@type': 'CollegeOrUniversity', name: site.university.name },
      ...(sameAs.length ? { sameAs } : {}),
    },
  ];
}
