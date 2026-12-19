// src/data/caseStudies.ts
// The Works pages: the full portfolio and the case studies, by slug (internal
// pathname /case-studies/<slug>, localized in i18n/routing.ts)

export const CASE_STUDY_SLUGS = ['voyages-leclerc', 'questix', 'delaveine', 'heroui', 'majitv', 'identity', 'vocajob'] as const;

export type CaseStudySlug = (typeof CASE_STUDY_SLUGS)[number];

export const isCaseStudySlug = (value: unknown): value is CaseStudySlug =>
  typeof value === 'string' && (CASE_STUDY_SLUGS as readonly string[]).includes(value);

/** Internal pathname of a case study page (typed for Link / getPathname) */
export const caseStudyHref = (slug: CaseStudySlug) => `/case-studies/${slug}` as const;

/** "Next case study" at the bottom of each page: one loop through them all */
export const nextCaseStudy = (slug: CaseStudySlug): CaseStudySlug =>
  CASE_STUDY_SLUGS[(CASE_STUDY_SLUGS.indexOf(slug) + 1) % CASE_STUDY_SLUGS.length];

/**
 * Pages linked from the rest of the site. Until a page is in this list, the
 * cards and links leading to it show without a link (no dead end while the
 * pages are being integrated); its URL still works.
 */
export const PUBLISHED_CASE_STUDIES: readonly CaseStudySlug[] = CASE_STUDY_SLUGS;

/** Whether the "All my work" page is linked from the rest of the site */
export const ALL_WORKS_PUBLISHED = true;

export const isPublished = (slug: CaseStudySlug) => PUBLISHED_CASE_STUDIES.includes(slug);

/**
 * Personal and open source work, presented as "projects" rather than case
 * studies (as in the full portfolio): the closing block says "Next project"
 * when it leads to one of them
 */
export const PROJECT_SLUGS: readonly CaseStudySlug[] = ['identity', 'heroui'];
