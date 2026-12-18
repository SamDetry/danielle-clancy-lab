// Fixed facts about the lab. Translatable/editable text lives in src/i18n/ and src/content/.
// Anything marked TODO is a placeholder to confirm with the PI before launch.

export const site = {
  name: 'Clancy Lab',
  // TODO: confirm the PI's name as it should appear publicly.
  pi: 'Dr Danielle Clancy',
  piShort: 'Danielle Clancy',
  url: 'https://clancy-lab.netlify.app', // TODO: final domain
  // Draft: not in Google until launch. Also remove X-Robots-Tag in netlify.toml.
  indexable: false,
  // Which provisional mark from src/assets/logos/ to show (K11–K16). Logo is not final.
  logo: 'K14' as 'K11' | 'K12' | 'K13' | 'K14' | 'K15' | 'K16',
  email: '', // TODO: PI or lab email, e.g. firstname.lastname@ed.ac.uk
  centre: { name: 'Centre for Inflammation Research', url: 'https://inflammation-research.ed.ac.uk/' },
  institute: { name: 'Institute for Regeneration and Repair', url: 'https://regeneration-repair.ed.ac.uk/' },
  university: { name: 'The University of Edinburgh', url: 'https://www.ed.ac.uk/' },
  funder: { name: 'Wellcome', award: 'Career Development Award', url: 'https://wellcome.org/' },
  address: {
    building: 'Institute for Regeneration and Repair',
    campus: 'Edinburgh BioQuarter',
    street: '4–5 Little France Drive',
    city: 'Edinburgh',
    postalCode: 'EH16 4UU',
    country: 'GB',
    countryName: 'United Kingdom',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Institute+for+Regeneration+and+Repair+4-5+Little+France+Drive+Edinburgh+EH16+4UU',
    directionsUrl: 'https://regeneration-repair.ed.ac.uk/about/contact-us',
  },
  // PI profile links. Empty = hidden. TODO: fill in.
  profiles: {
    university: '',
    orcid: '',
    scholar: '',
    pubmed: '',
    linkedin: '',
    bluesky: '',
  },
};
