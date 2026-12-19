import { cn } from '@/lib/utils';
import { nextCaseStudy } from '@/src/data/caseStudies';
import type { HerouiContent } from '@/src/content/works/heroui/fr';
import { ArrowIcon } from '../icons';
import {
  BlockLabel, Caption, ChapterHeading, FactsCard, Note, Prose, StepGrid, StudyFacts, StudyLead, StudySection,
  StudyTitle, Summary, TextWithAside, ToolTag, type Accent,
} from '../study/blocks';
import { ZoomImage, type ZoomSlide } from '../study/media';
import { NextStudy } from '../study/navigation';

const ACCENT: Accent = { text: '#8fbaf5', soft: 'rgba(47,128,237,0.14)' };

/** Link to GitHub (new tab), in the accent color */
const ExternalLink = ({ href, children }: { href: string; children: string }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="ab-arrow inline-flex items-center gap-1.5 w-fit text-[13px] font-medium rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
    style={{ color: ACCENT.text }}
  >
    {children}<ArrowIcon size={14} />
  </a>
);

/**
 * Gallery of "The library in pictures", in the order of the content's images:
 * 12 columns on desktop (7 + 5, 5 + 7, then the documentation full width),
 * 2 on tablet (the documentation still full width), 1 on phones. Literal
 * classes, so Tailwind generates them.
 */
const LIBRARY_LAYOUT: { span: string; height: string; sizes: string; slide: Pick<ZoomSlide, 'fit' | 'pos' | 'bg'> }[] = [
  { span: 'lg:col-span-7', height: 'h-[240px] md:h-[300px] lg:h-[400px]', sizes: '(min-width: 1024px) 670px, (min-width: 768px) 50vw, 100vw', slide: { fit: 'contain', bg: '#050608' } },
  { span: 'lg:col-span-5', height: 'h-[240px] md:h-[300px] lg:h-[400px]', sizes: '(min-width: 1024px) 480px, (min-width: 768px) 50vw, 100vw', slide: { fit: 'contain', bg: '#030405' } },
  { span: 'lg:col-span-5', height: 'h-[240px] md:h-[300px]', sizes: '(min-width: 1024px) 480px, (min-width: 768px) 50vw, 100vw', slide: { fit: 'cover', bg: '#0a1a3a' } },
  { span: 'lg:col-span-7', height: 'h-[180px] md:h-[300px]', sizes: '(min-width: 1024px) 670px, (min-width: 768px) 50vw, 100vw', slide: { fit: 'contain', bg: '#050608' } },
  { span: 'md:col-span-2 lg:col-span-12', height: 'h-[280px] md:h-[400px] lg:h-[440px]', sizes: '(min-width: 1152px) 1152px, 100vw', slide: { fit: 'cover', pos: 'center top', bg: '#000000' } },
];

/** HeroUI: the library in pictures (#produit), then three chapters (#tests, #documentation, #retiens) */
export const HerouiStudy = ({ c }: { c: HerouiContent }) => {
  const { project, library, tests, docs, lessons } = c;
  // One lightbox series for the five screenshots
  const librarySlides: ZoomSlide[] = library.images.map((image, i) => ({ ...image, ...LIBRARY_LAYOUT[i].slide }));
  const upcoming = tests.upcoming.draft ? null : tests.upcoming;

  return (
    <>
      <div className="flex flex-wrap items-center gap-3 mb-5">
        <span className="text-xs font-medium tracking-[0.12em] uppercase text-gray-400">{c.kicker.label}</span>
        {c.kicker.tags.map((tag) => <ToolTag key={tag}>{tag}</ToolTag>)}
      </div>
      <StudyTitle>{c.title}</StudyTitle>
      <StudyLead>{c.lead}</StudyLead>
      <Summary items={c.summary} />

      <div className="mb-24 md:mb-[120px] grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)] gap-10 items-start">
        <StudyFacts {...c.facts} />
        <div className="max-lg:order-first">
          <ZoomImage group={[{ ...c.hero, bg: '#000000', pos: 'center top' }]} index={0} className="h-[240px] md:h-[360px] lg:h-[404px] rounded-2xl" />
        </div>
      </div>

      {/* The project */}
      <StudySection className="md:mb-[140px]">
        <TextWithAside aside={<FactsCard items={project.facts} />} className="mb-10">
          <div className="flex flex-col gap-5">
            <h2 className="text-[32px] md:text-[40px] lg:text-5xl leading-[1.1] font-black tracking-[-0.025em] text-heading">{project.title}</h2>
            <Prose paragraphs={project.paragraphs} />
          </div>
        </TextWithAside>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          {project.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1.5 p-[22px] rounded-[14px] bg-white/3 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.07)]">
              <span className="text-[28px] md:text-[34px] leading-none font-extrabold tracking-[-0.02em] text-heading">{stat.value}</span>
              <span className="text-[13px] leading-[1.45] text-gray-400">{stat.label}</span>
            </div>
          ))}
        </div>
        <span className="block mt-2.5 text-xs text-gray-500">{project.statsNote}</span>
      </StudySection>

      {/* Overview - The library in pictures */}
      <StudySection id="produit" className="md:mb-[140px]">
        <ChapterHeading chapter={library.chapter} name={library.name} title={library.title} lead={library.lead} accent={ACCENT} />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-x-4 gap-y-6">
          {librarySlides.map((slide, i) => (
            <figure key={slide.src} className={cn('flex flex-col gap-2.5', LIBRARY_LAYOUT[i].span)}>
              <ZoomImage group={librarySlides} index={i} sizes={LIBRARY_LAYOUT[i].sizes} className={cn('rounded-2xl', LIBRARY_LAYOUT[i].height)} />
              <Caption className="leading-[1.5]">{slide.label}</Caption>
            </figure>
          ))}
        </div>
        <span className="block mt-3.5 text-xs text-gray-500">{library.source}</span>
      </StudySection>

      {/* Chapter 1 - The tests */}
      <StudySection id="tests" className="md:mb-[140px]">
        <ChapterHeading chapter={tests.chapter} name={tests.name} title={tests.title} lead={tests.lead} accent={ACCENT} />
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-8 lg:gap-12 items-start mb-14">
          <Prose paragraphs={tests.paragraphs} />
          {upcoming && (
            <div className="flex flex-col gap-2.5 p-7 rounded-2xl border border-dashed border-white/18 bg-white/2">
              <span className="self-start px-2.5 py-[3px] rounded-full text-[11px] tracking-[0.12em] uppercase text-[#fbbf24] bg-[rgba(251,191,36,0.1)]">{upcoming.label}</span>
              <span className="text-xl font-bold text-heading">{upcoming.title}</span>
              <p className="text-[15px] leading-[1.65] font-light text-soft">{upcoming.text}</p>
            </div>
          )}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start">
          <div className="flex flex-col gap-4">
            <BlockLabel>{tests.android.label}</BlockLabel>
            <span className="text-2xl md:text-[26px] leading-[1.2] font-extrabold tracking-[-0.02em] text-heading">{tests.android.title}</span>
            <p className="text-base leading-[1.65] font-light text-body">{tests.android.text}</p>
            <ol>
              {tests.android.log.map((entry) => (
                <li key={entry.date} className="grid grid-cols-[92px_1fr] gap-4 py-3.5 border-t border-divider">
                  <span className="pt-[3px] text-xs tracking-[0.08em] uppercase text-gray-400">{entry.date}</span>
                  <span className="flex flex-col gap-1">
                    <span className="text-base font-bold text-heading">{entry.title}</span>
                    <p className="text-sm leading-[1.65] font-light text-soft">{entry.text}</p>
                  </span>
                </li>
              ))}
            </ol>
            <Note>{tests.android.note}</Note>
            <ExternalLink href={tests.android.link.href}>{tests.android.link.label}</ExternalLink>
          </div>
          <ZoomImage group={[{ ...tests.android.image, bg: '#0d1117', pos: 'center top' }]} index={0} className="h-[380px] md:h-[480px] lg:h-[560px] rounded-[14px]" />
        </div>
        <div className="mt-14 rounded-2xl bg-[#0a0c0f] border-2 border-white/5 px-6 md:px-9 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-6 lg:gap-10 items-start">
            <div className="flex flex-col gap-2.5">
              <BlockLabel>{tests.table.label}</BlockLabel>
              <span className="text-[22px] leading-[1.25] font-extrabold text-heading">{tests.table.title}</span>
              <ExternalLink href={tests.table.link.href}>{tests.table.link.label}</ExternalLink>
            </div>
            <StepGrid items={tests.table.steps} columns={3} className="lg:grid-cols-3 sm:grid-cols-3" />
          </div>
        </div>
      </StudySection>

      {/* Chapter 2 - The documentation */}
      <StudySection id="documentation" className="md:mb-[140px]">
        <ChapterHeading chapter={docs.chapter} name={docs.name} title={docs.title} lead={docs.lead} accent={ACCENT} />
        <p className="max-w-[760px] mb-8 text-base md:text-lg leading-[1.65] font-light text-body">{docs.text}</p>
        <ZoomImage group={[{ ...docs.image, bg: '#0d1117', pos: 'center top' }]} index={0} className="h-[280px] md:h-[400px] lg:h-[480px] rounded-2xl" sizes="(min-width: 1152px) 1152px, 100vw" />
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          {docs.prs.map((pr) => (
            <div key={pr.id} className="flex flex-col gap-2.5 p-[22px] rounded-[14px] bg-white/3 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.07)]">
              <span className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-heading">{pr.id}</span>
                <span className="px-2.5 py-[3px] rounded-full text-[11px] font-semibold text-white bg-[#8250df]">{docs.merged}</span>
              </span>
              <span className="text-xs tracking-[0.08em] uppercase text-gray-400">{pr.date}</span>
              <span className="text-[17px] font-bold text-heading">{pr.title}</span>
              <p className="text-sm leading-[1.65] font-light text-soft">{pr.text}</p>
              <span className="mt-auto pt-1.5"><ExternalLink href={pr.href}>{docs.linkLabel}</ExternalLink></span>
            </div>
          ))}
        </div>
      </StudySection>

      {/* Chapter 3 - What I keep from it */}
      <StudySection id="retiens">
        <ChapterHeading chapter={lessons.chapter} name={lessons.name} title={lessons.title} lead={lessons.lead} accent={ACCENT} />
        <StepGrid items={lessons.items} columns={3} />
      </StudySection>

      <NextStudy slug={nextCaseStudy('heroui')} title={c.next.title} text={c.next.text} />
    </>
  );
};
