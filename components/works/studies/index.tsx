import type { ReactNode } from 'react';
import type { Locale } from '@/i18n/routing';
import type { CaseStudySlug } from '@/src/data/caseStudies';
import { leclercEn } from '@/src/content/works/voyages-leclerc/en';
import { leclercFr } from '@/src/content/works/voyages-leclerc/fr';
import { LeclercStudy } from './LeclercStudy';
import { questixEn } from '@/src/content/works/questix/en';
import { questixFr } from '@/src/content/works/questix/fr';
import { QuestixStudy } from './QuestixStudy';
import { delaveineEn } from '@/src/content/works/delaveine/en';
import { delaveineFr } from '@/src/content/works/delaveine/fr';
import { DelaveineStudy } from './DelaveineStudy';
import { herouiEn } from '@/src/content/works/heroui/en';
import { herouiFr } from '@/src/content/works/heroui/fr';
import { HerouiStudy } from './HerouiStudy';
import { majitvEn } from '@/src/content/works/majitv/en';
import { majitvFr } from '@/src/content/works/majitv/fr';
import { MajitvStudy } from './MajitvStudy';
import { identityEn } from '@/src/content/works/identity/en';
import { identityFr } from '@/src/content/works/identity/fr';
import { IdentityStudy } from './IdentityStudy';
import { vocajobEn } from '@/src/content/works/vocajob/en';
import { vocajobFr } from '@/src/content/works/vocajob/fr';
import { VocajobStudy } from './VocajobStudy';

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
  delaveine: {
    meta: (locale) => {
      const c = locale === 'en' ? delaveineEn : delaveineFr;
      return { ...c.meta, back: c.back };
    },
    render: (locale) => <DelaveineStudy c={locale === 'en' ? delaveineEn : delaveineFr} />,
  },
  heroui: {
    meta: (locale) => {
      const c = locale === 'en' ? herouiEn : herouiFr;
      return { ...c.meta, back: c.back };
    },
    render: (locale) => <HerouiStudy c={locale === 'en' ? herouiEn : herouiFr} />,
  },
  majitv: {
    meta: (locale) => {
      const c = locale === 'en' ? majitvEn : majitvFr;
      return { ...c.meta, back: c.back };
    },
    render: (locale) => <MajitvStudy c={locale === 'en' ? majitvEn : majitvFr} />,
  },
  identity: {
    meta: (locale) => {
      const c = locale === 'en' ? identityEn : identityFr;
      return { ...c.meta, back: c.back };
    },
    render: (locale) => <IdentityStudy c={locale === 'en' ? identityEn : identityFr} />,
  },
  vocajob: {
    meta: (locale) => {
      const c = locale === 'en' ? vocajobEn : vocajobFr;
      return { ...c.meta, back: c.back };
    },
    render: (locale) => <VocajobStudy c={locale === 'en' ? vocajobEn : vocajobFr} />,
  },
};
