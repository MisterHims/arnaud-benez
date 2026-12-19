import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { caseStudyHref, isPublished, type CaseStudySlug } from '@/src/data/caseStudies';
import { ArrowIcon } from '../icons';
import type { Accent } from './blocks';

/** Cards leading to the chapters of the page (in-page anchors) */
export const ChapterCards = ({ items, accent }: { items: { id: string; chapter: string; title: string; text: string }[]; accent: Accent }) => (
  <div className={items.length === 4 ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-14' : 'grid grid-cols-1 md:grid-cols-3 gap-4 mt-14'}>
    {items.map((item) => (
      <a
        key={item.id}
        href={`#${item.id}`}
        className="ab-card flex flex-col gap-1.5 px-[22px] py-5 rounded-[14px] bg-white/3 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.07)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
      >
        <span className="text-[11px] tracking-[0.12em] uppercase" style={{ color: accent.text }}>{item.chapter}</span>
        <span className="text-lg font-bold text-heading">{item.title}</span>
        <span className="text-sm leading-[1.45] text-gray-400">{item.text}</span>
      </a>
    ))}
  </div>
);

/**
 * "Next case study" at the bottom of a study: a link once that study is
 * published, the same panel without a link (nor arrow) until then.
 */
export const NextStudy = async ({ slug, title, text, kind = 'study' }: {
  slug: CaseStudySlug;
  title: string;
  text: string;
  /** "Next case study", or "Next project" (a personal or volunteer project) */
  kind?: 'study' | 'project';
}) => {
  const t = await getTranslations('CaseStudy');
  const content = (
    <div className="flex flex-col gap-2">
      <span className="block text-xs uppercase tracking-[0.12em] font-medium text-gray-400">{kind === 'project' ? t('nextProject') : t('nextStudy')}</span>
      <span className="text-[28px] md:text-4xl font-extrabold tracking-[-0.02em] text-heading">{title}</span>
      <span className="text-base font-light text-gray-400">{text}</span>
    </div>
  );
  const className = 'flex items-center justify-between gap-8 mb-24 p-7 md:p-10 rounded-[20px] bg-linear-135 from-[#101215] to-card-ground shadow-[inset_0_0_0_1px_rgba(255,255,255,0.07)]';
  return isPublished(slug) ? (
    <Link href={caseStudyHref(slug)} className={`ab-next ${className} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60`}>
      {content}
      <span className="ab-next-arrow shrink-0 size-14 rounded-full flex items-center justify-center bg-white/8 text-white"><ArrowIcon size={20} /></span>
    </Link>
  ) : (
    <div className={className}>{content}</div>
  );
};
