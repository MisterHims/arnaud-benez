import type { ReactNode } from 'react';
import type { Locale } from '@/i18n/routing';
import type { CaseStudySlug } from '@/src/data/caseStudies';
import { leclercEn } from '@/src/content/works/voyages-leclerc/en';
import { leclercFr } from '@/src/content/works/voyages-leclerc/fr';
import { LeclercStudy } from './LeclercStudy';

interface StudyEntry {
  meta: (locale: Locale) => { title: string; description: string; image: string; back: string };
  render: (locale: Locale) => ReactNode;
}

/** The case studies integrated so far, by slug (the others are 404) */
export const STUDIES: Partial<Record<CaseStudySlug, StudyEntry>> = {
  'voyages-leclerc': {
    meta: (locale) => {
      const c = locale === 'en' ? leclercEn : leclercFr;
      return { ...c.meta, back: c.back };
    },
    render: (locale) => <LeclercStudy c={locale === 'en' ? leclercEn : leclercFr} />,
  },
};
