import { nextCaseStudy } from '@/src/data/caseStudies';
import type { MajitvContent } from '@/src/content/works/majitv/fr';
import { Deck } from '../Deck';
import {
  BlockLabel, ChapterHeading, FactsCard, NumberedList, Prose, StudyFacts, StudyLead, StudySection, StudyTitle, Summary,
  TextWithAside, ToolTag, type Accent,
} from '../study/blocks';
import { ZoomImage } from '../study/media';
import { ChapterCards, NextStudy } from '../study/navigation';

const ACCENT: Accent = { text: '#8fbaf5', soft: 'rgba(47,128,237,0.14)' };
const CULT_RED = '#e0303b';

/** "My role" note, tinted with the accent */
const RoleNote = ({ label, text }: { label: string; text: string }) => (
  <div className="flex flex-col sm:flex-row gap-2 sm:gap-3.5 items-start px-5 py-4 mb-10 rounded-[14px] bg-[rgba(143,186,245,0.06)] shadow-[inset_0_0_0_1px_rgba(143,186,245,0.2)]">
    <span className="shrink-0 mt-0.5 text-[11px] font-semibold tracking-[0.12em] uppercase" style={{ color: ACCENT.text }}>{label}</span>
    <p className="text-[15px] leading-[1.65] font-light text-body">{text}</p>
  </div>
);

/** Three titled points on a divided row */
const Points = ({ items, className }: { items: { title: string; text: string }[]; className?: string }) => (
  <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 ${className ?? ''}`}>
    {items.map((item) => (
      <div key={item.title} className="flex flex-col gap-1.5 pt-3.5 border-t border-divider">
        <span className="text-[15px] font-bold text-heading">{item.title}</span>
        <p className="text-sm leading-[1.65] font-light text-soft">{item.text}</p>
      </div>
    ))}
  </div>
);

/** MajiTV: four chapters (#trendboard, #culte, #chaine, #planning) */
export const MajitvStudy = ({ c }: { c: MajitvContent }) => {
  const { intro, trendboard, cult, channel, planning } = c;
  const trend = [trendboard.cover, trendboard.conclusion.image];
  const live = [cult.live, cult.chat.image];
  const chaine = [channel.panels, { ...channel.badges.image, bg: '#1a0508', fit: 'contain' as const }, channel.offline.image];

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
        <Deck
          slides={c.hero}
          auto={5000}
          overlay
          arrows
          priority
          rootClassName="max-lg:order-first flex flex-col gap-2"
          className="h-[260px] md:h-[400px] lg:h-[478px] rounded-2xl"
          thumbs={{ className: 'grid grid-cols-5 gap-1.5 md:gap-2 px-0.5', itemClassName: 'h-12 md:h-[86px] rounded-lg outline-offset-2' }}
        />
      </div>

      {/* A channel to bring to life */}
      <StudySection className="md:mb-[140px]">
        <TextWithAside aside={<FactsCard items={intro.facts} />} className="mb-12">
          <div className="flex flex-col gap-5">
            <h2 className="text-[32px] md:text-[40px] lg:text-5xl leading-[1.1] font-black tracking-[-0.025em] text-heading text-balance">{intro.title}</h2>
            <Prose paragraphs={intro.paragraphs} />
          </div>
        </TextWithAside>
        <ChapterCards items={intro.chapters} accent={ACCENT} />
      </StudySection>

      {/* Chapter 1 - The trendboard */}
      <StudySection id="trendboard" className="md:mb-[140px]">
        <ChapterHeading chapter={trendboard.chapter} name={trendboard.name} title={trendboard.title} lead={trendboard.lead} accent={ACCENT} />
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-8 lg:gap-12 items-center mb-6">
          <Prose paragraphs={trendboard.paragraphs} />
          <ZoomImage group={trend} index={0} className="h-[240px] md:h-[300px] rounded-[14px]" />
        </div>
        {trendboard.references.map((ref) => (
          <div key={ref.name} className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-8 lg:gap-12 items-start py-10 md:py-12 border-t border-divider">
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-1.5">
                <span className="text-[11px] font-semibold tracking-[0.12em] uppercase" style={{ color: CULT_RED }}>{ref.number}</span>
                <span className="text-[26px] md:text-[30px] leading-[1.1] font-extrabold tracking-[-0.02em] text-heading">{ref.name}</span>
              </div>
              <div className="flex gap-2">
                {ref.colors.map((color) => (
                  <div key={color.hex} className="flex-1 flex flex-col gap-1.5">
                    <span className="h-11 rounded-lg shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)]" style={{ background: color.hex }} />
                    <span className="text-[11px] tracking-[0.04em] text-gray-400">{color.hex}</span>
                    <span className="text-[11px] leading-[1.3] text-gray-500">{color.role}</span>
                  </div>
                ))}
              </div>
              <NumberedList items={ref.points} />
              <div className="px-4 py-3.5 rounded-xl bg-[rgba(224,48,59,0.08)] shadow-[inset_0_0_0_1px_rgba(224,48,59,0.25)]">
                <span className="block mb-1 text-[11px] font-semibold tracking-[0.12em] uppercase" style={{ color: CULT_RED }}>{trendboard.keptLabel}</span>
                <p className="text-sm leading-[1.65] font-light text-body">{ref.kept}</p>
              </div>
            </div>
            <Deck slides={ref.slides} tabs className="h-[260px] md:h-[400px] lg:h-[452px] rounded-[14px]" sizes="(min-width: 1024px) 60vw, 100vw" />
          </div>
        ))}
        <div className="mt-6 rounded-2xl bg-[#0a0c0f] border-2 border-white/5 p-6 md:p-9">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-8 lg:gap-10 items-center">
            <ZoomImage group={trend} index={1} className="h-[220px] md:h-[260px] rounded-xl" />
            <div className="flex flex-col gap-3.5">
              <BlockLabel>{trendboard.conclusion.label}</BlockLabel>
              <span className="text-2xl md:text-[26px] leading-[1.2] font-extrabold tracking-[-0.02em] text-heading text-balance">{trendboard.conclusion.title}</span>
              <p className="text-base leading-[1.65] font-light text-body">{trendboard.conclusion.text}</p>
            </div>
          </div>
        </div>
      </StudySection>

      {/* Chapter 2 - The cult live */}
      <StudySection id="culte" className="md:mb-[140px]">
        <ChapterHeading chapter={cult.chapter} name={cult.name} title={cult.title} lead={cult.lead} accent={ACCENT} />
        <p className="max-w-[760px] mb-8 text-base md:text-lg leading-[1.65] font-light text-body">{cult.text}</p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 mb-10">
          {cult.words.map((word) => (
            <div key={word.after} className="flex flex-col gap-1.5 px-5 py-[18px] rounded-[14px] bg-white/3 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.07)]">
              <span className="text-xs text-gray-500 line-through">{word.before}</span>
              <span className="text-lg font-bold text-heading">{word.after}</span>
            </div>
          ))}
        </div>
        <RoleNote label={cult.roleLabel} text={cult.role} />
        <div className="flex flex-col gap-4">
          <ZoomImage group={live} index={0} className="h-[260px] md:h-[440px] lg:h-[640px] rounded-2xl" sizes="(min-width: 1152px) 1152px, 100vw" />
          <Points items={cult.livePoints} className="mt-2" />
        </div>
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-8 lg:gap-12 items-center">
          <ZoomImage group={live} index={1} className="h-[240px] md:h-[380px] rounded-2xl" />
          <div className="flex flex-col gap-4">
            <BlockLabel>{cult.chat.label}</BlockLabel>
            <p className="text-base leading-[1.65] font-light text-body">{cult.chat.text}</p>
            <NumberedList items={cult.chat.points} />
          </div>
        </div>
      </StudySection>

      {/* Chapter 3 - The channel */}
      <StudySection id="chaine" className="md:mb-[140px]">
        <ChapterHeading chapter={channel.chapter} name={channel.name} title={channel.title} lead={channel.lead} accent={ACCENT} />
        <p className="max-w-[760px] mb-8 text-base md:text-lg leading-[1.65] font-light text-body">{channel.text}</p>
        <RoleNote label={cult.roleLabel} text={channel.role} />
        <ZoomImage group={chaine} index={0} className="h-[260px] md:h-[440px] lg:h-[620px] rounded-2xl bg-[#0b0b0d]" sizes="(min-width: 1152px) 1152px, 100vw" />
        <Points items={channel.panelPoints} className="mt-6" />
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-8 lg:gap-12 items-center">
          <ZoomImage group={chaine} index={1} className="h-[260px] md:h-[360px] rounded-2xl" />
          <div className="flex flex-col gap-4">
            <BlockLabel>{channel.badges.label}</BlockLabel>
            <span className="text-2xl md:text-[26px] leading-[1.2] font-extrabold tracking-[-0.02em] text-heading">{channel.badges.title}</span>
            <p className="text-base leading-[1.65] font-light text-body">{channel.badges.text}</p>
            <p className="text-base leading-[1.65] font-light text-soft">{channel.badges.quote}</p>
          </div>
        </div>
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-8 lg:gap-12 items-center">
          <ZoomImage group={chaine} index={2} className="h-[240px] md:h-[400px] rounded-2xl" />
          <div className="flex flex-col gap-4">
            <BlockLabel>{channel.offline.label}</BlockLabel>
            <p className="text-base leading-[1.65] font-light text-body">{channel.offline.text}</p>
          </div>
        </div>
      </StudySection>

      {/* Chapter 4 - The schedule */}
      <StudySection id="planning">
        <ChapterHeading chapter={planning.chapter} name={planning.name} title={planning.title} lead={planning.lead} accent={ACCENT} />
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] gap-8 lg:gap-12 items-center">
          <ZoomImage group={[planning.image]} index={0} className="h-[240px] md:h-[420px] rounded-2xl" />
          <div className="flex flex-col gap-4">
            <BlockLabel>{planning.label}</BlockLabel>
            <p className="text-base leading-[1.65] font-light text-body">{planning.text}</p>
            <p className="text-[15px] leading-[1.65] font-light text-soft">{planning.note}</p>
            <NumberedList items={planning.points} />
          </div>
        </div>
      </StudySection>

      <NextStudy slug={nextCaseStudy('majitv')} title={c.next.title} text={c.next.text} kind="project" />
    </>
  );
};
