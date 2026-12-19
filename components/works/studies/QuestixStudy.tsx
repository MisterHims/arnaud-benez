import { cn } from '@/lib/utils';
import { nextCaseStudy } from '@/src/data/caseStudies';
import type { QuestixContent } from '@/src/content/works/questix/fr';
import { Deck } from '../Deck';
import { ArrowIcon } from '../icons';
import {
  BlockLabel, DashList, FactsCard, NumberedCards, PointGrid, Prose, SectionHeading, StepGrid, StudyFacts, StudyKicker,
  StudyLead, StudySection, StudyTitle, Summary, TagRows, TextWithAside,
} from '../study/blocks';
import { ZoomImage } from '../study/media';
import { NextStudy } from '../study/navigation';

const RED = '#f87171';
const GREEN = '#4ade80';

/** Small label of a sub-block ("The problem", "My part") */
const Label = ({ children, color }: { children: string; color?: string }) => (
  <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-gray-400" style={color ? { color } : undefined}>{children}</span>
);

/** Timeline in rows of four: dot on a line, period, title (an anchor link when given), text, tags */
const Timeline = ({ items }: { items: QuestixContent['beginnings']['timeline'] }) => {
  const rows = [items.slice(0, 4), items.slice(4)];
  return (
    <div className="flex flex-col gap-10">
      {rows.map((row, r) => (
        <div key={r} className="relative">
          <div aria-hidden="true" className="max-md:hidden absolute left-[7px] right-0 top-1.5 h-0.5 bg-zinc-900" />
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {row.map((item) => (
              <div key={item.period} className="flex flex-col gap-2.5">
                <span className={cn(
                  'relative z-1 size-3.5 rounded-full shadow-[0_0_0_4px_#000000]',
                  'current' in item && item.current ? 'bg-white shadow-[0_0_0_4px_#000000,0_0_20px_rgba(255,255,255,0.5)]' : 'bg-[oklch(27.8%_0.0102_257)]'
                )} />
                <span className={cn('text-xs font-medium tracking-[0.12em] uppercase', 'current' in item && item.current ? 'text-white' : 'text-gray-400')}>{item.period}</span>
                {'anchor' in item && item.anchor ? (
                  <a href={`#${item.anchor}`} className="ab-arrow inline-flex items-center gap-2 text-lg font-bold text-heading w-fit rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60">
                    {item.title}<span className="inline-flex text-gray-400 rotate-90"><ArrowIcon /></span>
                  </a>
                ) : (
                  <span className="text-lg font-bold text-heading">{item.title}</span>
                )}
                <p className="text-sm leading-[1.65] font-light text-soft">{item.text}</p>
                <span className="flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span key={tag} className="text-[10px] font-semibold tracking-[0.12em] uppercase px-1.5 py-0.5 rounded text-gray-500 shadow-[inset_0_0_0_1px_oklch(27.8%_0.0102_257)]">{tag}</span>
                  ))}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

/** Questix (short version of the mockup) */
export const QuestixStudy = ({ c }: { c: QuestixContent }) => {
  const { beginnings, stories, mockups, visual, designSystem, method } = c;
  const bar = [{ src: mockups.bar.src, label: mockups.bar.label, bg: '#141414', fit: 'contain' as const, pos: 'left center' }];
  const palette = visual.palette;

  return (
    <>
      <StudyKicker label={c.kicker.label} tag={c.kicker.tag} />
      <StudyTitle>{c.title}</StudyTitle>
      <StudyLead>{c.lead}</StudyLead>
      <Summary items={c.summary} />

      <div className="mb-24 md:mb-[120px] grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)] gap-10 items-start">
        <StudyFacts {...c.facts} />
        <Deck
          slides={c.hero}
          auto={5000}
          overlay
          arrows
          priority
          rootClassName="max-lg:order-first flex flex-col gap-2"
          className="h-[260px] md:h-[400px] lg:h-[500px] rounded-2xl"
          thumbs={{ className: 'grid grid-cols-6 gap-1.5 md:gap-2 px-0.5', itemClassName: 'h-12 md:h-[86px] rounded-lg outline-offset-2' }}
        />
      </div>

      {/* 01 - Context */}
      <StudySection>
        <SectionHeading eyebrow={c.context.eyebrow} title={c.context.title} />
        <TextWithAside aside={<FactsCard items={c.context.facts} />}>
          <Prose paragraphs={c.context.paragraphs} />
        </TextWithAside>
      </StudySection>

      {/* 02 - The beginnings */}
      <StudySection>
        <SectionHeading eyebrow={beginnings.eyebrow} title={beginnings.title} lead={beginnings.lead} />
        <NumberedCards items={beginnings.steps} />
        <div className="mt-10">
          <BlockLabel className="mb-3">{beginnings.toolsLabel}</BlockLabel>
          <TagRows rows={beginnings.tools} />
        </div>
        <div className="mt-[72px]">
          <BlockLabel className="mb-5">{beginnings.timelineLabel}</BlockLabel>
          <Timeline items={beginnings.timeline} />
        </div>
      </StudySection>

      {/* 03 - Three core problems */}
      <StudySection id="histoires" className="md:mb-24">
        <SectionHeading eyebrow={stories.eyebrow} title={stories.title} />
        <p className="max-w-[760px] mb-2 text-base md:text-lg leading-[1.65] font-light text-body">{stories.text}</p>
        {stories.items.map((story) => (
          <div key={story.number} className="py-10 md:py-14 border-t border-divider">
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-x-14 gap-y-8 mb-7">
              <div className="flex flex-col gap-3.5">
                <span className="text-xs font-medium tracking-[0.12em] text-gray-400">{story.number}</span>
                <h3 className="text-[28px] md:text-4xl leading-[1.1] font-extrabold tracking-[-0.02em] text-heading text-balance">{story.title}</h3>
                <div className="flex flex-col gap-1.5 mt-1.5">
                  <Label color={RED}>{stories.labels.problem}</Label>
                  <p className="text-base md:text-[17px] leading-[1.65] font-light text-body">{story.problem}</p>
                </div>
              </div>
              <div className="flex flex-col gap-[18px]">
                <div className="flex flex-col gap-2">
                  <Label>{stories.labels.how}</Label>
                  <DashList items={story.how} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <Label>{stories.labels.together}</Label>
                    <DashList items={story.together} tone="soft" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label color={GREEN}>{stories.labels.mine}</Label>
                    <DashList items={story.mine} />
                  </div>
                </div>
              </div>
            </div>
            <Deck slides={story.slides} tabs className="h-[260px] md:h-[400px] lg:h-[480px] rounded-xl" sizes="(min-width: 1152px) 1152px, 100vw" />
            {story.caption && <p className="mt-3 text-[13px] leading-normal font-light text-gray-400">{story.caption}</p>}
            <div className="mt-4 flex flex-wrap gap-x-2.5 gap-y-1 items-baseline">
              <Label>{stories.labels.notYet}</Label>
              <span className="text-sm leading-normal font-light text-gray-400">{story.notYet}</span>
            </div>
          </div>
        ))}
      </StudySection>

      {/* 04 - Upcoming features */}
      <StudySection className="md:mb-24">
        <SectionHeading eyebrow={mockups.eyebrow} title={mockups.title} lead={mockups.lead} />
        <figure className="mb-2 flex flex-col gap-2.5">
          <ZoomImage group={bar} index={0} className="h-14 md:h-[72px] rounded-xl" />
          <figcaption className="text-[13px] leading-normal font-light text-gray-400">{mockups.bar.caption}</figcaption>
        </figure>
        {mockups.items.map((item) => (
          <div key={item.number} className="py-10 md:py-12 border-t border-divider">
            <div className="mb-7">
              <div className="flex flex-wrap items-center gap-2.5 mb-3">
                <span className="text-xs font-medium tracking-[0.12em] text-gray-400">{item.number}</span>
                <span className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[#fbbf24] bg-[rgba(251,191,36,0.1)] px-2 py-0.5 rounded-full">{mockups.labels.status}</span>
              </div>
              <h3 className="mb-6 text-[28px] md:text-4xl leading-[1.1] font-extrabold tracking-[-0.02em] text-heading text-balance">{item.title}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2 px-6 py-[22px] rounded-[14px] bg-white/2 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.05)]">
                  <Label color={RED}>{mockups.labels.today}</Label>
                  <p className="text-base leading-[1.65] font-light text-soft">{item.today}</p>
                </div>
                <div className="flex flex-col gap-2 px-6 py-[22px] rounded-[14px] bg-linear-135 from-[#101215] to-card-ground shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)]">
                  <Label color={GREEN}>{mockups.labels.proposal}</Label>
                  <p className="text-base leading-[1.65] font-light text-body">{item.proposal}</p>
                </div>
              </div>
              {item.decisions.length > 0 && (
                <div className="mt-5 flex flex-col gap-2.5">
                  <Label>{mockups.labels.decisions}</Label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
                    {item.decisions.map((d) => (
                      <span key={d} className="flex gap-2.5 text-sm leading-[1.55] font-light text-soft"><span aria-hidden="true" className="text-gray-500">—</span><span>{d}</span></span>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <Deck
              slides={item.slides}
              tabs
              className={cn('h-[260px] md:h-[400px] rounded-xl', item.height === 460 ? 'lg:h-[460px]' : 'lg:h-[490px]')}
              sizes="(min-width: 1152px) 1152px, 100vw"
            />
            {item.caption && <p className="mt-3 text-[13px] leading-normal font-light text-gray-400">{item.caption}</p>}
          </div>
        ))}
      </StudySection>

      {/* 05 - Visual direction */}
      <StudySection>
        <SectionHeading eyebrow={visual.eyebrow} title={visual.title} lead={visual.lead} />
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 lg:gap-14 items-start">
          {/* Questix's own palette, drawn in its colors */}
          <div className="rounded-xl bg-[#0d1424] border border-[rgba(148,163,184,0.16)] p-5 text-[#e6e9f2]">
            <div className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#94a0b8] mb-3">{palette.nightLabel}</div>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {['#070b16', '#0f1525', '#182036', '#2a3350', '#9aa4bd', '#f1f3f8'].map((color, i) => (
                <span key={color} className="flex flex-col gap-1.5">
                  <span className="h-14 rounded-lg shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]" style={{ background: color }} />
                  <span className="text-[11px] text-[#94a0b8]">{palette.night[i]}</span>
                </span>
              ))}
            </div>
            <div className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#94a0b8] mt-6 mb-3">{palette.colorLabel}</div>
            <div className="flex flex-wrap gap-2">
              {['#4ade80', '#f87171', '#22d3ee', '#fb923c'].map((color, i) => (
                <span key={color} className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold" style={{ color, background: `color-mix(in srgb, ${color} 12%, transparent)` }}>
                  <span className="size-1.5 rounded-full" style={{ background: color }} />
                  {palette.states[i]}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 mt-2.5">
              <span className="px-3.5 py-2 rounded-lg text-[13px] font-semibold text-white bg-[#5b5bf0]">{palette.buttons[0]}</span>
              <span className="px-3.5 py-2 rounded-lg text-[13px] font-semibold text-[#fbbf24] bg-[rgba(251,191,36,0.1)] shadow-[inset_0_0_0_1px_rgba(251,191,36,0.4)]">{palette.buttons[1]}</span>
            </div>
            <p className="mt-4 text-xs leading-normal text-[#94a0b8]">{palette.note}</p>
          </div>
          <StepGrid items={visual.principles} columns={3} titleSize="lg" className="sm:grid-cols-1 lg:grid-cols-1" />
        </div>
      </StudySection>

      {/* 06 - Design system */}
      <StudySection id="design-system">
        <SectionHeading eyebrow={designSystem.eyebrow} title={designSystem.title} lead={designSystem.lead} />
        <div className="flex flex-col md:flex-row md:items-center gap-2.5">
          {designSystem.pipeline.map((step, i) => (
            <div key={step.title} className="contents">
              <div className="flex-1 flex flex-col gap-0.5 px-4 py-3.5 rounded-xl bg-white/4 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]">
                <span className="font-mono text-[13px] text-white">{step.title}</span>
                <span className="text-xs text-gray-400">{step.text}</span>
              </div>
              {i < designSystem.pipeline.length - 1 && <span aria-hidden="true" className="self-center text-gray-500 rotate-90 md:rotate-0"><ArrowIcon /></span>}
            </div>
          ))}
        </div>
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-6 items-start">
          <div className="flex flex-col gap-4">
            <div className="rounded-xl bg-[#0d1424] border border-[rgba(148,163,184,0.16)] p-5 text-[#e6e9f2]">
              <div className="flex items-baseline gap-2.5 mb-3.5">
                <span className="text-sm font-semibold">{designSystem.campaignColor.title}</span>
                <span className="text-[13px] text-[#94a0b8]">{designSystem.campaignColor.selected}</span>
              </div>
              <div className="grid grid-cols-8 gap-2 sm:gap-2.5 max-w-[390px]">
                {['#f87171', '#fed7aa', '#fde047', '#4ade80', '#a5f3fc', '#60a5fa', '#c4b5fd', '#f472b6', '#ef4444', '#c2410c', '#eab308', '#15803d', '#06b6d4', '#3b82f6', '#7c3aed', '#db2777'].map((color, i) => (
                  <span
                    key={color}
                    title={designSystem.campaignColor.names[i]}
                    className="aspect-square rounded-lg"
                    style={{ background: color, boxShadow: i === 8 ? '0 0 0 2px #0d1424, 0 0 0 4px #ffffff' : undefined }}
                  />
                ))}
              </div>
              <p className="mt-3.5 text-[13px] text-[#94a0b8]">{designSystem.campaignColor.note}</p>
            </div>
            <p className="text-[15px] leading-[1.65] font-light text-soft">{designSystem.campaignColor.text}</p>
          </div>
          <Deck slides={designSystem.themes} tabs className="h-[240px] md:h-[380px] rounded-xl" sizes="(min-width: 1024px) 60vw, 100vw" />
        </div>
      </StudySection>

      {/* 07 - How I work */}
      <StudySection>
        <SectionHeading eyebrow={method.eyebrow} title={method.title} />
        <NumberedCards items={method.steps} columns={5} />
        <div className="mt-12">
          <BlockLabel className="mb-2">{method.learnedLabel}</BlockLabel>
          <PointGrid items={method.learned} />
        </div>
      </StudySection>

      <NextStudy slug={nextCaseStudy('questix')} title={c.next.title} text={c.next.text} />
    </>
  );
};
