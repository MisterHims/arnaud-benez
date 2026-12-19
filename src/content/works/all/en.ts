import { MEDIA } from '../media';
import type { AllWorksContent } from './types';

const DARK = '#0b0d10';
const WHITE = '#ffffff';

/** "All my work" (English translation of the mockup's texts) */
export const allWorksEn: AllWorksContent = {
  meta: {
    title: 'All my work',
    description: 'Fifteen years of projects around e-commerce, travel and branding: five case studies in depth, then everything else, client by client.',
  },
  title: 'Works',
  intro: 'Fifteen years of projects around e-commerce, travel and branding. First five case studies in depth, then everything else, client by client.',
  toc: [
    { label: 'Case studies', target: 'etudes-de-cas' },
    { label: 'Voyages E.Leclerc', target: 'clients' },
    { label: 'Delaveine', target: 'clients' },
    { label: 'Freelance', target: 'clients' },
    { label: 'Collaborations', target: 'clients' },
    { label: 'Personal projects', target: 'personnels' },
    { label: 'School', target: 'ecole' },
  ],
  caseStudies: {
    eyebrow: '01 - Case studies',
    title: 'Case studies',
    intro: 'Five projects told in depth: the context, my role, the decisions and what came of them.',
    featured: {
      link: { slug: 'questix' },
      tag: 'Questix - SaaS product',
      badge: 'Flagship project',
      title: 'Questix: designing and coding a product end to end',
      text: 'A platform for game masters and their players, whose product, design and front-end I lead, on desktop, tablet and mobile.',
      meta: [
        { label: 'Role', value: 'Co-founder - in charge of product, design and front-end' },
        { label: 'Period', value: 'Since 2023' },
        { label: 'In figures', value: '~1,900 commits in a monorepo of 10 applications', draft: true },
      ],
      chips: ['Front-end', 'Next.js', 'Product design', 'Design system', 'Responsive'],
      slides: [
        { src: MEDIA.questix.app, label: 'Character sheet', pos: '30% top' },
        { src: MEDIA.questix.pages, label: 'Pages mockup', pos: 'left top' },
        { src: MEDIA.questix.loot, label: 'Loot mockup', pos: '30% top' },
        { src: MEDIA.questix.assets, label: 'Assets mockup', pos: 'left top' },
        { src: MEDIA.questix.campaignSettings, label: 'Campaign settings', pos: 'right top' },
      ],
    },
    rows: [
      [
        {
          link: { slug: 'voyages-leclerc', hash: 'site' },
          tag: 'Voyages E.Leclerc - Website',
          period: '2018 – today',
          title: 'The website: successive redesigns and continuous improvement',
          text: 'Evolving a high-traffic travel website, redesign after redesign, guided by data.',
          role: 'UI/UX Product Designer and art director, in-house',
          images: [
            { src: MEDIA.leclerc.homeMay2024, alt: 'The home page in May 2024', pos: 'center top', label: 'May 2024' },
            { src: MEDIA.leclerc.homeToday, alt: 'The home page today', pos: 'center top', label: 'Today' },
          ],
          imageHeight: 'tall',
        },
        {
          link: { slug: 'voyages-leclerc', hash: 'charte' },
          tag: 'Voyages E.Leclerc - Brand',
          period: '2025 – 2026',
          title: 'Communication guidelines for a network of more than 260 agencies',
          text: 'Leading the new guidelines, from accessible colors to shop window templates.',
          role: 'Art director and main decision-maker',
          images: [{ src: MEDIA.leclerc.charter, alt: '' }],
          imageHeight: 'tall',
        },
      ],
      [
        {
          link: { slug: 'voyages-leclerc', hash: 'outils' },
          tag: 'Voyages E.Leclerc - Tools',
          period: '2018 – today',
          title: 'Equipping the marketing teams',
          text: 'Kits and templates that make the teams autonomous: emails, offer videos, live shopping.',
          role: 'UI/UX designer and art director',
          images: [{ src: MEDIA.leclerc.tools, alt: '', bg: WHITE }],
          imageHeight: 'short',
        },
        {
          link: { slug: 'delaveine' },
          tag: 'Delaveine - E-commerce',
          period: '2013 – 2015',
          title: 'A fashion store, on every screen',
          text: 'First job: the web profile of a menswear brand, my first website from start to finish.',
          role: 'Graphic and web designer',
          images: [{ src: MEDIA.delaveine.card, alt: '', pos: 'center 30%', bg: WHITE }],
          imageHeight: 'short',
        },
      ],
    ],
  },
  clients: {
    eyebrow: '02 - By client',
    title: 'Client by client',
    intro: 'Everything else, sorted by client: each one’s case studies, then what I made alongside.',
    alsoMadeLabel: 'Also made',
    groups: [
      {
        logo: { name: 'Voyages-Leclerc', label: 'Voyages E.Leclerc', height: 40 },
        name: 'Voyages E.Leclerc',
        text: 'The website, the brand and the marketing teams’ tools: more than eight years growing an online travel agency, with the network’s agencies and external partners.',
        meta: [
          { label: 'Sector', value: 'Travel agency, network of more than 260 agencies and an e-commerce website' },
          { label: 'Role', value: 'UI/UX Product Designer & art director' },
          { label: 'Period', value: 'June 2018 – today' },
          { label: 'Setting', value: 'Employee - e-commerce department, from 6 to 11 people' },
        ],
        caseStudiesLabel: 'Case studies',
        studies: [
          { link: { slug: 'voyages-leclerc', hash: 'site' }, title: 'The website: successive redesigns and continuous improvement', subtitle: 'UI/UX, design system, A/B tests, SEO, accessibility' },
          { link: { slug: 'voyages-leclerc', hash: 'charte' }, title: 'Communication guidelines 2025-2026', subtitle: 'Art direction, graphic system, accessibility' },
          { link: { slug: 'voyages-leclerc', hash: 'outils' }, title: 'Equipping the marketing teams', subtitle: 'Emailing kits, video templates, live shopping' },
        ],
        alsoMade: [
          { src: MEDIA.leclerc.posters, title: 'Partner posters and flyers', caption: 'Agency windows, a template for tour operators', bg: DARK },
          { src: MEDIA.leclerc.brochures, title: 'Brochures', caption: 'Print', bg: DARK },
          { src: MEDIA.leclerc.newsletters, title: 'Newsletters', caption: 'Emailing', bg: DARK },
          { src: '', title: 'Promotional flyers', caption: 'With the marketing and production departments', draft: true },
          { src: '', title: 'Web banners', caption: 'Website and campaigns', draft: true },
          { src: MEDIA.leclerc.videoEdits, title: 'Video edits', caption: 'Offer presentations, live shopping', pos: 'center 30%', bg: DARK },
        ],
      },
      {
        logo: { name: 'Delaveine', label: 'Delaveine', height: 30 },
        name: 'Delaveine',
        text: 'My first job, the only in-house web profile of a brand founded in 1963: the e-commerce website and its responsive redesign (with an external developer for the back-end), and the online communication.',
        meta: [
          { label: 'Sector', value: 'Menswear, Paris' },
          { label: 'Role', value: 'Graphic & web designer' },
          { label: 'Period', value: 'February 2013 – June 2015' },
          { label: 'Setting', value: 'Employee - first job' },
        ],
        caseStudiesLabel: 'Case study',
        studies: [
          { link: { slug: 'delaveine' }, title: 'A fashion store, on every screen', subtitle: 'Web design, e-commerce, responsive, newsletters' },
        ],
        alsoMade: [
          { src: MEDIA.delaveine.newsletters, title: 'Newsletters and banners', caption: 'Emailing, promotions', pos: 'center 12%', bg: WHITE },
          { src: MEDIA.delaveine.icons, title: 'Website icons', caption: 'Inventory and uses, from 1,024 to 320 px', pos: 'center 20%', bg: WHITE },
          { src: MEDIA.delaveine.productPages, title: 'Product pages', caption: 'Photo retouching and compositing', pos: 'center 18%', bg: WHITE },
        ],
      },
      {
        name: 'Freelance & temping',
        text: 'Varied assignments, in direct contact with each client: websites, emailing and photo retouching.',
        meta: [
          { label: 'Role', value: 'UI/UX Designer & developer' },
          { label: 'Period', value: 'September 2015 – June 2018' },
          { label: 'Setting', value: 'Freelance and temp assignments' },
        ],
        studies: [],
        alsoMade: [
          { src: MEDIA.freelance.dogfidelity, title: 'DogFidelity', caption: 'Email campaigns', pos: 'center top', bg: DARK },
          { src: '', title: 'Professional photographers', caption: 'Websites', draft: true },
          { src: '', title: 'La Plateforme du Bâtiment', caption: 'E-commerce photo retouching', draft: true },
          { src: '', title: 'Ticketmaster', caption: 'To be specified', draft: true },
          { src: '', title: 'Inmac wstore', caption: 'To be specified', draft: true },
        ],
      },
      {
        name: 'Collaborations',
        text: 'Shorter collaborations, from the identity of a Twitch channel to collections of illustrated objects, by way of a career guidance association.',
        meta: [
          { label: 'MajiTV', value: 'Art direction advice - 2023' },
          { label: 'Vocajob', value: 'Volunteering, identity concepts - 2016' },
          { label: 'Zigoh (formerly Zigoniric)', value: 'Illustration, packaging, POS - 2011' },
        ],
        caseStudiesLabel: 'Case studies',
        studies: [
          { link: { slug: 'majitv' }, title: 'MajiTV, a Twitch channel with its own cult', subtitle: 'Trendboard, pixel art visual style, feedback on the designs' },
          { link: { slug: 'vocajob' }, title: 'Vocajob, three concepts to spark vocations', subtitle: 'Volunteering: mood board, three logo concepts, review' },
        ],
        alsoMade: [
          { src: MEDIA.majitv.chatScreen, title: 'MajiTV', caption: 'Chat screen and alert banner', bg: DARK },
          { src: MEDIA.zigoh.collections, title: 'Zigoh', caption: 'Collections of illustrated objects: packaging, POS', bg: WHITE },
          { src: MEDIA.vocajob.moodboard, title: 'Vocajob', caption: 'Annotated mood board', bg: WHITE },
        ],
        tileHeight: 200,
      },
    ],
  },
  personal: {
    eyebrow: '03 - Personal projects',
    title: 'Personal and open source projects',
    intro: 'What I build for myself and for the community, often where I try out what I don’t do at work yet.',
    cards: [
      {
        tag: 'Product', period: '2023 – today', title: 'Questix',
        text: 'CloudCastle’s product, detailed at the top of this page.', role: 'Co-founder',
        image: MEDIA.questix.card, link: { slug: 'questix' }, linkLabel: 'Read the case study',
      },
      {
        tag: 'Branding', period: '2015 – 2018', title: 'My brand, carved like a rune',
        text: 'My AB monogram, all straight lines, between Nordic runes and video games: from the business card to this website.', role: 'Personal project',
        image: MEDIA.identity.card, bg: '#101820', link: { slug: 'identity' }, linkLabel: 'See the project',
      },
      {
        tag: 'Open source', period: '2023 – 2024', title: 'HeroUI',
        text: 'Stress tests, bugs reproduced on real devices and documentation fixes, working with the founder.', role: 'Volunteer contributor',
        image: MEDIA.heroui.docs, link: { slug: 'heroui' }, linkLabel: 'See the project',
      },
      {
        tag: 'Open source', period: '2022 – today', title: 'Foundry VTT',
        text: 'Community modules for an online role-playing software.', role: 'Module developer',
        image: MEDIA.foundry.card,
      },
    ],
  },
  school: {
    eyebrow: '04 - Education',
    title: 'At school',
    intro: 'Itecom Art Design, Paris, 2011 – 2014: graphic design, web design and front-end development.',
    items: [
      { src: MEDIA.school.awarenessCampaign, title: 'Awareness campaign', caption: 'Photo compositing on water pollution', bg: DARK },
      { src: '', title: 'To be selected', caption: 'Graphic design or print', draft: true },
      { src: '', title: 'To be selected', caption: 'Web design', draft: true },
    ],
  },
};
