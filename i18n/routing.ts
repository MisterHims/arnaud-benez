import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['fr', 'en'],
  defaultLocale: 'fr',
  // Every URL carries its language ("/fr/…", "/en/…"): a shared link always
  // opens in its own language. Only the bare domain ("/") picks one, from
  // the visitor's choice (cookie) or browser language, French otherwise
  localePrefix: 'always',
  // Each section has its own shareable URL, with a slug in each language.
  // Keys are the internal pathnames (= section ids, see src/data/sections.ts)
  pathnames: {
    '/': '/',
    '/who-i-am': { fr: '/qui-suis-je', en: '/who-i-am' },
    '/what-i-do': { fr: '/ce-que-je-fais', en: '/what-i-do' },
    '/experience': { fr: '/experiences', en: '/experience' },
    '/works': { fr: '/realisations', en: '/works' },
    '/contact': '/contact',
    '/legal': { fr: '/mentions-legales', en: '/legal-notice' },
    // Works pages (app/[locale]/case-studies): the full portfolio and one page
    // per case study, under the Works section's slug in each language
    '/case-studies/all': { fr: '/realisations/tout', en: '/works/all' },
    '/case-studies/voyages-leclerc': { fr: '/realisations/voyages-leclerc', en: '/works/voyages-leclerc' },
    '/case-studies/questix': { fr: '/realisations/questix', en: '/works/questix' },
    '/case-studies/delaveine': { fr: '/realisations/delaveine', en: '/works/delaveine' },
    '/case-studies/heroui': { fr: '/realisations/heroui', en: '/works/heroui' },
    '/case-studies/majitv': { fr: '/realisations/majitv', en: '/works/majitv' },
    '/case-studies/identity': { fr: '/realisations/identite', en: '/works/identity' },
    '/case-studies/vocajob': { fr: '/realisations/vocajob', en: '/works/vocajob' },
  },
});

export type Locale = (typeof routing.locales)[number];
