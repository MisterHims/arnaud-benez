import type { ReactNode } from 'react';
import { Link } from '@/i18n/navigation';
import { caseStudyHref, isPublished } from '@/src/data/caseStudies';
import type { StudyLink as StudyLinkTarget } from '@/src/content/works/all/types';

/**
 * A link to a case study (or one of its chapters) once that page is
 * published; until then the same content without a link (no pointer, not
 * focusable), so cards keep their look and hover.
 */
export const StudyLink = ({ to, className, children }: { to: StudyLinkTarget; className?: string; children: ReactNode }) =>
  isPublished(to.slug)
    ? <Link href={{ pathname: caseStudyHref(to.slug), hash: to.hash }} className={className}>{children}</Link>
    : <div className={className}>{children}</div>;
