import { nextCaseStudy } from '@/src/data/caseStudies';
import type { VocajobContent } from '@/src/content/works/vocajob/fr';
import { Deck } from '../Deck';
import {
  BlockLabel, ChapterHeading, FactsCard, NumberedList, Prose, StepGrid, StudyFacts, StudyLead, StudySection, StudyTitle,
  Summary, TextWithAside, ToolTag, type Accent,
} from '../study/blocks';
import { ZoomImage } from '../study/media';
import { ChapterCards, NextStudy } from '../study/navigation';

const ACCENT: Accent = { text: '#8fbaf5', soft: 'rgba(47,128,237,0.14)' };
const YELLOW = '#FBF100';

/** Vocajob: three chapters (#recherche, #pistes, #suite) */
export const VocajobStudy = ({ c }: { c: VocajobContent }) => {
  const { intro, research, concepts, next } = c;
  const recherche = [{ ...research.moodboard, bg: '#ffffff', fit: 'contain' as const }, { ...research.start.image, bg: '#f0f0f0' }];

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
        <div className="flex flex-col gap-5">
          <StudyFacts {...c.facts} />
          <div className="flex flex-col gap-1 pt-4 border-t border-divider">
            <span className="text-[11px] uppercase tracking-[0.12em] font-medium text-gray-400">{c.facts.outcome.label}</span>
            <span className="text-[15px] leading-normal font-light text-body">{c.facts.outcome.value}</span>
          </div>
        </div>
        <Deck
          slides={c.hero}
          auto={5000}
          overlay
          arrows
          priority
          rootClassName="max-lg:order-first flex flex-col gap-2"
          className="h-[280px] md:h-[460px] lg:h-[600px] rounded-2xl"
          thumbs={{ className: 'grid grid-cols-4 gap-1.5 md:gap-2 px-0.5', itemClassName: 'h-12 md:h-[86px] rounded-lg outline-offset-2' }}
        />
      </div>

      {/* A career guidance association */}
      <StudySection className="md:mb-[140px]">
        <TextWithAside aside={<FactsCard items={intro.facts} />} className="mb-10">
          <div className="flex flex-col gap-5">
            <h2 className="text-[32px] md:text-[40px] lg:text-5xl leading-[1.1] font-black tracking-[-0.025em] text-heading text-balance">{intro.title}</h2>
            <Prose paragraphs={intro.paragraphs} />
          </div>
        </TextWithAside>
        <ChapterCards items={intro.chapters} accent={ACCENT} />
      </StudySection>

      {/* Chapter 1 - The research */}
      <StudySection id="recherche" className="md:mb-[140px]">
        <ChapterHeading chapter={research.chapter} name={research.name} title={research.title} lead={research.lead} accent={ACCENT} />
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-8 lg:gap-12 items-center">
          <div className="flex flex-col gap-4">
            {research.paragraphs.map((p) => <p key={p} className="text-base md:text-[17px] leading-[1.65] font-light text-body">{p}</p>)}
          </div>
          <ZoomImage group={recherche} index={0} className="h-[280px] md:h-[380px] lg:h-[420px] rounded-[14px]" />
        </div>
        <div className="mt-12 rounded-2xl bg-[#0a0c0f] border-2 border-white/5 px-6 md:px-9 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-8 lg:gap-10 items-center">
            <ZoomImage group={recherche} index={1} className="h-[220px] md:h-[300px] rounded-xl" />
            <div className="flex flex-col gap-3">
              <BlockLabel>{research.start.label}</BlockLabel>
              <span className="text-[22px] leading-[1.25] font-extrabold text-heading">{research.start.title}</span>
              <p className="text-[15px] leading-[1.65] font-light text-soft">{research.start.text}</p>
            </div>
          </div>
        </div>
      </StudySection>

      {/* Chapter 2 - Three concepts */}
      <StudySection id="pistes" className="md:mb-[140px]">
        <ChapterHeading chapter={concepts.chapter} name={concepts.name} title={concepts.title} lead={concepts.lead} accent={ACCENT} />
        {concepts.items.map((concept) => (
          <div key={concept.name} className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-8 lg:gap-12 items-start py-10 md:py-12 border-t border-divider">
            <div className="flex flex-col gap-[18px]">
              <div className="flex flex-col gap-1.5">
                <span className="text-[11px] font-semibold tracking-[0.12em] uppercase" style={{ color: YELLOW }}>{concept.number}</span>
                <span className="text-[26px] md:text-[30px] leading-[1.1] font-extrabold tracking-[-0.02em] text-heading">{concept.name}</span>
              </div>
              <p className="text-base leading-[1.65] font-light text-body">{concept.text}</p>
              <div className="flex gap-2">
                {concept.colors.map((color, i) => (
                  <div key={`${color.hex}-${i}`} className="flex-1 min-w-0 flex flex-col gap-1.5">
                    <span className="h-11 rounded-lg shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)]" style={{ background: color.hex }} />
                    <span className="text-[11px] tracking-[0.04em] text-gray-400 truncate">{color.hex}</span>
                    <span className="text-[11px] leading-[1.3] text-gray-500">{color.role}</span>
                  </div>
                ))}
              </div>
              <NumberedList items={concept.points} />
              <div className="px-4 py-3.5 rounded-xl bg-[rgba(251,241,0,0.07)] shadow-[inset_0_0_0_1px_rgba(251,241,0,0.25)]">
                <span className="block mb-1 text-[11px] font-semibold tracking-[0.12em] uppercase" style={{ color: YELLOW }}>{concepts.reviewLabel}</span>
                <p className="text-sm leading-[1.65] font-light text-body">{concept.review}</p>
              </div>
            </div>
            <Deck
              slides={[
                { src: concept.images[0], label: concepts.tabs.proposal },
                { src: concept.images[1], label: concepts.tabs.review },
              ]}
              tabs
              className="h-[260px] md:h-[400px] lg:h-[452px] rounded-[14px]"
              sizes="(min-width: 1024px) 60vw, 100vw"
            />
          </div>
        ))}
      </StudySection>

      {/* Chapter 3 - What came next */}
      <StudySection id="suite">
        <ChapterHeading chapter={next.chapter} name={next.name} title={next.title} lead={next.lead} accent={ACCENT} />
        <p className="max-w-[760px] mb-8 text-base md:text-lg leading-[1.65] font-light text-body">{next.text}</p>
        <StepGrid items={next.lessons} columns={3} />
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-8 lg:gap-12 items-center">
          <ZoomImage group={[{ ...next.today.image, bg: '#ffffff', pos: 'center top' }]} index={0} className="h-[220px] md:h-[300px] rounded-[14px]" />
          <div className="flex flex-col gap-3">
            <BlockLabel>{next.today.label}</BlockLabel>
            <p className="text-[15px] leading-[1.65] font-light text-soft">{next.today.text}</p>
          </div>
        </div>
      </StudySection>

      <NextStudy slug={nextCaseStudy('vocajob')} title={c.nextStudy.title} text={c.nextStudy.text} />
    </>
  );
};
