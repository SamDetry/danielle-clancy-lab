// All site text in English (the only language for now).
// Fields that the lab edits in the CMS (/admin) are overridden by src/content/lab.json; see withEdits() in ./index.ts.
// "TODO" text is a placeholder: the lab is new, so people, papers and photos are not filled in yet.

export type Person = { name: string; role: string; bio?: string; photo?: string; link?: string };
export type Publication = { authors: string; title: string; journal: string; year: string; url?: string; note?: string };
export type NewsItem = { date?: string; title: string; text: string; link?: string };
export type Opening = { title: string; summary: string; deadline?: string; link?: string };
export type Theme = { id: string; title: string; summary: string; questions: string[] };
export type Approach = { title: string; text: string };

export const en = {
  htmlLang: 'en-GB',
  ogLocale: 'en_GB',
  titleSuffix: 'Clancy Lab, University of Edinburgh',
  homeTitle: 'Clancy Lab | Structural and molecular immunology, University of Edinburgh',
  description:
    'The Clancy Lab studies the molecular mechanisms that regulate immune cell signalling, combining structural biology, cell biology and in vivo models, at the Centre for Inflammation Research, University of Edinburgh.',
  tagline: 'Structural and molecular immunology',

  nav: {
    home: 'Home',
    research: 'Research',
    people: 'People',
    publications: 'Publications',
    news: 'News',
    join: 'Join us',
    contact: 'Contact',
    privacy: 'Privacy',
  },

  ui: {
    skip: 'Skip to content',
    mainMenu: 'Main menu',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    homeLink: 'Clancy Lab, home',
    placeholder: 'To fill in',
    photoPlaceholder: 'Photo to come',
    readMore: 'Read more',
    allNews: 'All news',
    ogAlt: 'Clancy Lab logo: the Castle Rock skyline drawn as a chromatogram trace above an electron-microscopy grid',
    logoAlt: 'Clancy Lab',
  },

  home: {
    eyebrow: 'Centre for Inflammation Research · University of Edinburgh',
    lead:
      'We study how immune cells read and relay signals, from the atomic structure of signalling proteins to their behaviour in cells and in vivo.',
    ctaResearch: 'Our research',
    ctaJoin: 'Join the lab',
    researchTitle: 'What we work on',
    researchIntro:
      'Immune cells decide when to act, and how strongly, through networks of signalling proteins. We want to know how those proteins are built, how they assemble and switch on, and what happens in inflammation when that control fails.',
    approachTitle: 'How we work',
    approachIntro: 'We follow a question from purified protein to living tissue, keeping structure, cell biology and in vivo work in one lab.',
    newLabTitle: 'A new lab in Edinburgh',
    newLabText:
      'The Clancy Lab is a new independent research group, funded by a Wellcome Career Development Award. We are based in the Centre for Inflammation Research, part of the Institute for Regeneration and Repair at the University of Edinburgh BioQuarter.',
    newsTitle: 'News',
    joinTitle: 'Want to help build the lab?',
    joinText:
      'We are always glad to hear from curious, motivated scientists: research assistants, PhD students, postdocs and fellows. Joining early means helping shape where the research goes.',
    joinCta: 'Ways to join',
    supportedBy: 'Based at and supported by',
  },

  research: {
    title: 'Research',
    intro:
      'We investigate the molecular mechanisms that regulate immune cell signalling, combining structural and cell biology approaches with in vivo models.',
    // TODO: these three themes are draft wording built from the job advert. The PI should rewrite them.
    themes: [
      {
        id: 'structure',
        title: 'Building blocks of immune signalling',
        summary:
          'We produce immune signalling proteins and complexes and determine their structures, to see how they recognise partners, assemble and change shape when they are switched on or off.',
        questions: [
          'How do signalling proteins assemble into active complexes?',
          'Which conformational changes turn a signal on, and which turn it off?',
        ],
      },
      {
        id: 'cells',
        title: 'From structure to cell',
        summary:
          'Structures suggest mechanisms; cells tell us whether they matter. We test structure-guided mutations and tools in immune cells to link molecular detail to cell behaviour.',
        questions: [
          'Do the interfaces we see in structures control signalling in immune cells?',
          'How is the strength and timing of a signal tuned?',
        ],
      },
      {
        id: 'inflammation',
        title: 'Signalling in inflammation',
        summary:
          'Working within the Centre for Inflammation Research, we use in vivo models to ask how these mechanisms shape inflammation and its resolution, and where they could be targeted.',
        questions: [
          'What happens in tissue when signalling control is lost?',
          'Which molecular steps are promising points for intervention?',
        ],
      },
    ] as Theme[],
    approachTitle: 'Approaches',
    approaches: [
      { title: 'Protein production and biochemistry', text: 'Expression and purification of signalling proteins and complexes; binding and activity assays.' },
      { title: 'Structural biology and cryo-EM', text: 'Single-particle cryo-electron microscopy and complementary structural methods.' },
      { title: 'Cell and molecular biology', text: 'Structure-guided mutants, genetic tools and signalling read-outs in immune cells.' },
      { title: 'Immunology and in vivo models', text: 'Testing mechanisms in models of inflammation, with Edinburgh BioQuarter facilities and collaborators.' },
    ] as Approach[],
    environmentTitle: 'Where we work',
    environmentText:
      'The lab is part of the Centre for Inflammation Research within the Institute for Regeneration and Repair, on the Edinburgh BioQuarter campus next to the Royal Infirmary of Edinburgh. The University of Edinburgh hosts shared facilities for structural biology, imaging and in vivo research.',
  },

  people: {
    title: 'People',
    intro: 'The lab started in 2026. We are recruiting our first members now.',
    piTitle: 'Principal investigator',
    piRole: 'Group leader and Wellcome Career Development Fellow',
    // TODO: PI biography. Replace with the real text (training, previous labs, key results).
    piBio: [
      'TODO: Short biography. Where Danielle trained (PhD, postdoctoral work), the questions and techniques that led to this lab, and what drew them to Edinburgh.',
      'Danielle leads the Clancy Lab at the Centre for Inflammation Research, funded by a Wellcome Career Development Award.',
    ],
    teamTitle: 'Team',
    team: [] as Person[],
    teamEmpty: 'Our first team members are joining soon. Interested? See how to join.',
    alumniTitle: 'Alumni',
    alumni: [] as Person[],
    profileLinks: { university: 'University profile', orcid: 'ORCID', scholar: 'Google Scholar', pubmed: 'PubMed', linkedin: 'LinkedIn', bluesky: 'Bluesky' },
  },

  publications: {
    title: 'Publications',
    intro: 'Selected papers. The full list is on ORCID, Google Scholar and PubMed.',
    selectedTitle: 'Selected publications',
    // TODO: add the PI's key papers in the CMS.
    items: [] as Publication[],
    empty: 'Selected publications will be listed here.',
    fullListTitle: 'Full publication list',
  },

  news: {
    title: 'News',
    intro: 'Lab news, papers, people and events.',
    items: [
      {
        date: '2026-12-17',
        title: 'Research Assistant applications closed',
        text: 'Thank you to everyone who applied for our four-year Research Assistant position. We are now reviewing applications.',
      },
      {
        title: 'The Clancy Lab is funded by Wellcome',
        text: 'The lab is funded by a Wellcome Career Development Award to study the molecular mechanisms that regulate immune cell signalling.',
      },
    ] as NewsItem[],
    empty: 'No news yet.',
  },

  join: {
    title: 'Join us',
    intro:
      'We are building a new lab at the interface of structural biology, molecular biology and immunology, and we welcome enquiries from curious and motivated scientists at every stage.',
    openTitle: 'Open positions',
    openings: [] as Opening[],
    noOpenings:
      'There are no open positions right now. Applications for our Research Assistant post closed on 17 December 2026. We still welcome informal enquiries.',
    rolesTitle: 'Ways to join',
    roles: [
      { title: 'Research assistants and technicians', text: 'Posts are advertised on the University of Edinburgh vacancies site and listed here when open.' },
      { title: 'PhD students', text: 'Through Edinburgh PhD programmes and studentships. Get in touch before you apply to talk about a project.' },
      { title: 'Postdocs and fellows', text: 'We are happy to discuss fellowship applications that fit the lab, and advertise funded posts here.' },
      { title: 'Undergraduate and master’s projects', text: 'Honours and MSc projects when space allows; contact us with your programme and dates.' },
    ],
    offerTitle: 'What you can expect',
    offer: [
      'Training across protein biochemistry, structural biology, cell biology and in vivo work, in one project.',
      'Close day-to-day work with the PI, and a real say in the direction of a growing lab.',
      'A home in the Centre for Inflammation Research, with its seminars, shared facilities and community.',
      'Support for international applicants; advertised University posts may include visa sponsorship (check each advert).',
    ],
    lookTitle: 'Who we are looking for',
    lookText:
      'People with a background in molecular biology, biochemistry, structural biology, immunology or a related field, who are keen to learn new skills and want to help build a research group. You do not need to tick every box.',
    howTitle: 'How to get in touch',
    howText:
      'Email Danielle with a short note on what interests you about the lab, your CV, and when you could start. For advertised posts, apply through the University of Edinburgh vacancies site.',
    vacancies: { label: 'University of Edinburgh vacancies (jobs.ac.uk)', url: 'https://www.jobs.ac.uk/search/employer/the-university-of-edinburgh' },
    cultureTitle: 'How we work together',
    // TODO: the PI's own lab values. Placeholder wording.
    culture: [
      'Curiosity first: questions drive the methods, not the other way round.',
      'Rigour and openness: we share data, methods and reagents, and we say what we do not know.',
      'Everyone belongs: we support people of every background and career path.',
    ],
  },

  contact: {
    title: 'Contact',
    intro: 'Informal enquiries are welcome, about the research, collaborations or joining the lab.',
    emailTitle: 'Email',
    emailMissing: 'Email address to come.',
    addressTitle: 'Address',
    mapLink: 'Open in Google Maps',
    directionsLink: 'Getting to the Institute',
    profilesTitle: 'Elsewhere',
  },

  privacy: {
    title: 'Privacy',
    paragraphs: [
      'This website does not use cookies, analytics or tracking.',
      'The site is hosted by Netlify, which keeps standard server logs (such as IP address and browser type) for security and operation.',
      'If you email us, we use your message and address only to reply, and handle it under the University of Edinburgh’s data protection policy.',
    ],
  },

  footer: {
    addressTitle: 'Find us',
    linksTitle: 'Pages',
    fundedBy: 'Funded by a Wellcome Career Development Award.',
  },

  notFound: {
    title: 'Page not found',
    intro: 'This page does not exist or has moved.',
    back: 'Back to the home page',
  },
};

export type Content = typeof en;
