import { BrandMark } from '@/components/ui/BrandMark';
import { cn } from '@/lib/utils';
import { nextCaseStudy } from '@/src/data/caseStudies';
import type { IdentityContent } from '@/src/content/works/identity/fr';
import { Deck } from '../Deck';
import {
  BlockLabel, ChapterHeading, FactsCard, NumberedList, Prose, SectionHeading, StepGrid, StudyFacts, StudyLead, StudySection,
  StudyTitle, Summary, TextWithAside, ToolTag, type Accent,
} from '../study/blocks';
import { ZoomImage } from '../study/media';
import { ChapterCards, NextStudy } from '../study/navigation';

const ACCENT: Accent = { text: '#8fbaf5', soft: 'rgba(47,128,237,0.14)' };

/** The real monogram (the site's own logo symbol), labeled */
const Mark = ({ size, label, color = '#ffffff' }: { size: number; label: string; color?: string }) => (
  <span role="img" aria-label={label} className="inline-flex shrink-0" style={{ color, width: size, height: size }}>
    <BrandMark className="size-full" />
  </span>
);

/** "Mon identité": five chapters (#idee, #construction, #declinaisons, #couleurs, #usage) */
export const IdentityStudy = ({ c }: { c: IdentityContent }) => {
  const { idea, construction, variants, colors, usage } = c;
  const logo = construction.logoLabel;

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
            <span className="text-[11px] uppercase tracking-[0.12em] font-medium text-gray-400">{c.facts.today.label}</span>
            <span className="text-[15px] leading-normal font-light text-body">{c.facts.today.value}</span>
          </div>
        </div>
        <Deck
          slides={c.hero}
          auto={5000}
          overlay
          arrows
          priority
          rootClassName="max-lg:order-first flex flex-col gap-2"
          className="h-[260px] md:h-[420px] lg:h-[520px] rounded-2xl"
          thumbs={{ className: 'grid grid-cols-5 gap-1.5 md:gap-2 px-0.5', itemClassName: 'h-12 md:h-[86px] rounded-lg outline-offset-2' }}
        />
      </div>

      {/* 01 - Context */}
      <StudySection>
        <SectionHeading eyebrow={c.context.eyebrow} title={c.context.title} />
        <TextWithAside aside={<FactsCard items={c.context.facts} />}>
          <Prose paragraphs={c.context.paragraphs} />
        </TextWithAside>
        <ChapterCards items={c.context.chapters} accent={ACCENT} />
      </StudySection>

      {/* Chapter 1 - The idea */}
      <StudySection id="idee" className="md:mb-[140px]">
        <ChapterHeading chapter={idea.chapter} name={idea.name} title={idea.title} lead={idea.lead} accent={ACCENT} />
        <p className="max-w-[760px] mb-8 text-base md:text-lg leading-[1.65] font-light text-body">{idea.text}</p>
        <ZoomImage group={[{ ...idea.image, bg: '#fafcff' }]} index={0} className="h-[240px] md:h-[360px] lg:h-[420px] rounded-2xl" sizes="(min-width: 1152px) 1152px, 100vw" />
        <StepGrid items={idea.sources} columns={3} className="mt-8" />
      </StudySection>

      {/* Chapter 2 - The construction */}
      <StudySection id="construction" className="md:mb-[140px]">
        <ChapterHeading chapter={construction.chapter} name={construction.name} title={construction.title} lead={construction.lead} accent={ACCENT} />
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-8 lg:gap-12 items-center">
          <ZoomImage group={[{ ...construction.image, bg: '#101820' }]} index={0} className="h-[280px] md:h-[400px] lg:h-[440px] rounded-2xl" />
          <NumberedList items={construction.rules} />
        </div>
        <div className="mt-10 rounded-2xl bg-[#0a0c0f] border-2 border-white/5 px-6 md:px-9 py-8 flex flex-col gap-6">
          <BlockLabel>{construction.scaleLabel}</BlockLabel>
          <div className="flex flex-wrap items-end justify-between gap-6">
            {[96, 48, 32, 24, 16].map((size) => (
              <div key={size} className="flex flex-col items-center justify-end gap-3">
                <Mark size={size} label={logo} />
                <span className="text-xs tracking-[0.08em] text-gray-400">{size} px</span>
              </div>
            ))}
          </div>
          <p className="text-sm leading-[1.65] font-light text-gray-400">{construction.scaleNote}</p>
        </div>
      </StudySection>

      {/* Chapter 3 - The variants */}
      <StudySection id="declinaisons" className="md:mb-[140px]">
        <ChapterHeading chapter={variants.chapter} name={variants.name} title={variants.title} lead={variants.lead} accent={ACCENT} />
        <p className="max-w-[760px] mb-8 text-base md:text-lg leading-[1.65] font-light text-body">{variants.text}</p>
        <div className="rounded-2xl bg-[#0a0c0f] border-2 border-white/5 p-6 md:p-9 grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6">
          {variants.containers.map((container, i) => (
            <div key={container.title} className="flex flex-col items-center gap-3.5">
              <span className={cn('size-28 shrink-0 bg-[#2e3239] flex items-center justify-center', i === 1 && 'rounded-[34%]', i === 2 && 'rounded-full')}>
                <Mark size={44} label={logo} color="#d4d6da" />
              </span>
              <span className="text-[15px] font-bold text-heading">{container.title}</span>
              <span className="max-w-[220px] text-sm leading-[1.45] text-center text-gray-400">{container.text}</span>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
          {variants.images.map((image, i) => (
            <ZoomImage key={image.src} group={variants.images.map((img, j) => ({ ...img, bg: j === 1 ? '#101820' : '#0b0d10' }))} index={i} className="h-[220px] md:h-[260px] lg:h-[300px] rounded-2xl" />
          ))}
        </div>
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-8 lg:gap-12 items-start">
          <div className="flex flex-col gap-3">
            <BlockLabel>{variants.logotype.label}</BlockLabel>
            <p className="text-base leading-[1.65] font-light text-body">{variants.logotype.text}</p>
          </div>
          <StepGrid items={variants.logotype.uses} columns={3} className="lg:grid-cols-2" />
        </div>
      </StudySection>

      {/* Chapter 4 - Colors and texture */}
      <StudySection id="couleurs" className="md:mb-[140px]">
        <ChapterHeading chapter={colors.chapter} name={colors.name} title={colors.title} lead={colors.lead} accent={ACCENT} />
        <p className="max-w-[760px] mb-8 text-base md:text-lg leading-[1.65] font-light text-body">{colors.text}</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {colors.palette.map((color) => (
            <div key={color.hex} className="flex flex-col rounded-2xl overflow-hidden shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]">
              <div className="h-[200px] p-[22px] flex flex-col justify-end gap-1" style={{ background: color.hex, color: color.dark ? '#ffffff' : '#101820' }}>
                <span className="text-base font-bold">{color.name}</span>
                <span className="text-[13px] font-light opacity-80">{color.cmyk}</span>
                <span className="text-[13px] font-light opacity-80">{color.rgb}</span>
                <span className="text-[13px] font-medium tracking-[0.04em]">{color.hex}</span>
              </div>
              <div className="grow px-[22px] pt-[18px] pb-[22px] bg-[#0a0c0f]">
                <p className="text-sm leading-[1.65] font-light text-soft">{color.text}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-5">
          {colors.materials.map((material, i) => (
            <div key={material.src} className="flex flex-col gap-3.5">
              <ZoomImage group={colors.materials.map((m) => ({ src: m.src, label: m.label, bg: '#101820', pos: m.pos }))} index={i} className="h-[220px] md:h-[260px] rounded-2xl" />
              <span className="text-[17px] font-bold text-heading">{material.title}</span>
              <p className="text-[15px] leading-[1.65] font-light text-soft">{material.text}</p>
            </div>
          ))}
        </div>
      </StudySection>

      {/* Chapter 5 - In use */}
      <StudySection id="usage">
        <ChapterHeading chapter={usage.chapter} name={usage.name} title={usage.title} lead={usage.lead} accent={ACCENT} />
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-8 lg:gap-12 items-center">
          <ZoomImage group={[{ ...usage.cards.image, bg: '#dcdcdc' }]} index={0} className="h-[240px] md:h-[360px] rounded-2xl" />
          <div className="flex flex-col gap-4">
            <BlockLabel>{usage.cards.label}</BlockLabel>
            <NumberedList items={usage.cards.sides} />
          </div>
        </div>
        <div className="mt-12 rounded-2xl bg-[#0a0c0f] border-2 border-white/5 p-6 md:p-9 grid grid-cols-1 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-8 lg:gap-10 items-center">
          <div className="flex flex-col gap-3.5">
            <BlockLabel>{usage.firstSite.label}</BlockLabel>
            <Prose paragraphs={usage.firstSite.paragraphs} size="md" />
          </div>
          {/* The first site's menu, lighting up as you read */}
          <div aria-hidden="true" className="p-6 rounded-[14px] bg-[#101820] flex flex-col gap-3.5">
            <span className="flex items-center justify-between">
              <Mark size={28} label={logo} />
              <span className="text-[11px] tracking-[0.12em] uppercase text-gray-400">{usage.firstSite.menuLabel}</span>
            </span>
            {usage.firstSite.menu.map((item, i) => (
              <span key={item} className={cn('flex items-center gap-2.5 text-sm', i < 3 ? 'text-body' : 'text-gray-500')}>
                <span className={cn('size-2 rounded-full', i < 3 ? 'bg-white' : 'bg-white/15')} />
                {item}
              </span>
            ))}
          </div>
        </div>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-[200px_1fr] gap-8 md:gap-10 items-center">
          <div className="size-[200px] max-md:mx-auto rounded-3xl bg-linear-135 from-[#101215] to-card-ground shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)] flex items-center justify-center">
            <Mark size={88} label={logo} />
          </div>
          <div className="flex flex-col gap-3">
            <BlockLabel>{usage.today.label}</BlockLabel>
            <span className="text-2xl md:text-[28px] leading-[1.2] font-extrabold tracking-[-0.02em] text-heading">{usage.today.title}</span>
            <p className="text-base leading-[1.65] font-light text-body">{usage.today.text}</p>
          </div>
        </div>
      </StudySection>

      <NextStudy slug={nextCaseStudy('identity')} title={c.next.title} text={c.next.text} />
    </>
  );
};
