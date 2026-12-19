import type { ReactNode } from 'react';
import type { Locale } from '@/i18n/routing';
import type { CaseStudySlug } from '@/src/data/caseStudies';
import { leclercEn } from '@/src/content/works/voyages-leclerc/en';
import { leclercFr } from '@/src/content/works/voyages-leclerc/fr';
import { LeclercStudy } from './LeclercStudy';
import { questixEn } from '@/src/content/works/questix/en';
import { questixFr } from '@/src/content/works/questix/fr';
import { QuestixStudy } from './QuestixStudy';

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
  questix: {
    meta: (locale) => {
      const c = locale === 'en' ? questixEn : questixFr;
      return { ...c.meta, back: c.back };
    },
    render: (locale) => <QuestixStudy c={locale === 'en' ? questixEn : questixFr} />,
  },
};
