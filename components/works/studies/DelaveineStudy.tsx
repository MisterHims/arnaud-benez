import { nextCaseStudy } from '@/src/data/caseStudies';
import type { DelaveineContent } from '@/src/content/works/delaveine/fr';
import { Deck } from '../Deck';
import {
  AlsoList, BlockLabel, Caption, ChapterHeading, FactsCard, Note, NumberedList, Panel, PanelTitle, Prose, SectionHeading,
  StepGrid, StudyFacts, StudyKicker, StudyLead, StudySection, StudyTitle, Summary, TextWithAside, type Accent,
} from '../study/blocks';
import { ScrollPreview, ZoomImage, type ZoomSlide } from '../study/media';
import { ChapterCards, NextStudy } from '../study/navigation';

const ACCENT: Accent = { text: '#8fbaf5', soft: 'rgba(47,128,237,0.14)' };
const GRAY: Accent = { text: 'oklch(70.7% 0.0157 257)', soft: 'transparent' };

/** Delaveine: four chapters (#site, #ecrans, #tunnel, #newsletters) */
export const DelaveineStudy = ({ c }: { c: DelaveineContent }) => {
  const { site, screens, funnel, brand } = c;
  const product: ZoomSlide[] = [{ ...site.product.image, pos: 'center top' }];
  const devices: ZoomSlide[] = screens.devices.map((d) => ({ ...d, bg: '#3c3c3c', fit: 'contain' }));
  const icons: ZoomSlide[] = [{ ...brand.icons.image, bg: '#ffffff', fit: 'contain', pos: 'center top' }];

  return (
    <>
      <StudyKicker label={c.kicker.label} tag={c.kicker.tag} />
      <StudyTitle>{c.title}</StudyTitle>
      <StudyLead>{c.lead}</StudyLead>

      {/* Why this early project is still here */}
      <div className="relative mb-12 px-6 md:px-8 py-7 rounded-2xl bg-linear-135 from-[rgba(245,158,11,0.08)] to-[rgba(245,158,11,0.02)] to-60% shadow-[inset_0_0_0_1px_rgba(245,158,11,0.22)] grid grid-cols-1 lg:grid-cols-[220px_1fr_1fr] gap-6 lg:gap-8 items-start">
        <div className="flex flex-col gap-3">
          <span aria-hidden="true" className="size-10 rounded-full flex items-center justify-center bg-[rgba(245,158,11,0.14)] text-[#fbbf24] text-lg">✦</span>
          <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#fbbf24]">{c.aside.label}</span>
          <span className="text-xl leading-[1.25] font-extrabold text-heading">{c.aside.title}</span>
        </div>
        {c.aside.paragraphs.map((p) => <p key={p} className="text-base leading-[1.65] font-light text-body">{p}</p>)}
      </div>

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

      {/* Chapter 1 - The website */}
      <StudySection id="site" className="md:mb-[140px]">
        <ChapterHeading chapter={site.chapter} name={site.name} title={site.title} lead={site.lead} accent={ACCENT} />
        <p className="max-w-[760px] mb-10 text-base md:text-lg leading-[1.65] font-light text-body">{site.text}</p>
        <div className="grid grid-cols-1 lg:grid-cols-[560px_minmax(0,1fr)] gap-10 lg:gap-14 items-start">
          <figure className="flex flex-col gap-2 max-w-[560px]">
            <div className="rounded-xl bg-[#0b0d10] border border-divider">
              <ScrollPreview {...site.home} alt={site.home.label} className="h-[440px] md:h-[640px] rounded-xl bg-[#f2f2f2]" />
            </div>
            <Caption>{site.home.label}</Caption>
          </figure>
          <div className="pt-2"><NumberedList items={site.homePoints} /></div>
        </div>

        <div className="mt-20">
          <BlockLabel className="mb-2">{site.catalogue.label}</BlockLabel>
          <p className="max-w-[760px] mb-6 text-base leading-[1.65] font-light text-body">{site.catalogue.text}</p>
          <Deck slides={site.catalogue.slides} tabs className="h-[280px] md:h-[460px] lg:h-[620px] rounded-2xl" sizes="(min-width: 1152px) 1152px, 100vw" />
          <StepGrid items={site.catalogue.steps} className="mt-8" />
        </div>

        <div className="mt-20 grid grid-cols-1 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-10 lg:gap-12 items-center">
          <ZoomImage group={product} index={0} className="h-[320px] md:h-[440px] lg:h-[520px] rounded-xl" />
          <div className="flex flex-col gap-4">
            <BlockLabel>{site.product.label}</BlockLabel>
            <NumberedList items={site.product.points} />
          </div>
        </div>
      </StudySection>

      {/* Chapter 2 - Every screen */}
      <StudySection id="ecrans" className="md:mb-[140px]">
        <ChapterHeading chapter={screens.chapter} name={screens.name} title={screens.title} lead={screens.lead} accent={ACCENT} />
        <p className="max-w-[760px] mb-10 text-base md:text-lg leading-[1.65] font-light text-body">{screens.text}</p>
        <div className="grid grid-cols-2 md:grid-cols-[minmax(0,5fr)_minmax(0,4fr)_minmax(0,3fr)] gap-5 items-end">
          {screens.devices.slice(0, 3).map((device, i) => (
            <figure key={device.src} className={i === 0 ? 'col-span-2 md:col-span-1 flex flex-col gap-2' : 'flex flex-col gap-2'}>
              <ZoomImage group={devices} index={i} className="h-[300px] md:h-[360px] lg:h-[420px] rounded-xl" sizes="(min-width: 768px) 40vw, 100vw" />
              <Caption>{device.label}</Caption>
            </figure>
          ))}
        </div>
        <div className="mt-5 grid grid-cols-2 md:grid-cols-[minmax(0,6fr)_minmax(0,3fr)_minmax(0,3fr)] gap-5 items-end">
          {screens.devices.slice(3).map((device, i) => (
            <figure key={device.src} className={i === 0 ? 'col-span-2 md:col-span-1 flex flex-col gap-2' : 'flex flex-col gap-2'}>
              <ZoomImage group={devices} index={i + 3} className="h-[220px] md:h-[260px] lg:h-[300px] rounded-xl" sizes="(min-width: 768px) 50vw, 100vw" />
              <Caption>{device.label}</Caption>
            </figure>
          ))}
        </div>
        <StepGrid items={screens.steps} className="mt-10" />
      </StudySection>

      {/* Chapter 3 - The checkout */}
      <StudySection id="tunnel" className="md:mb-[140px]">
        <ChapterHeading chapter={funnel.chapter} name={funnel.name} title={funnel.title} lead={funnel.lead} accent={ACCENT} />
        <p className="max-w-[760px] mb-8 text-base md:text-lg leading-[1.65] font-light text-body">{funnel.text}</p>
        <Deck slides={funnel.slides} tabs className="h-[300px] md:h-[520px] lg:h-[690px] rounded-2xl" sizes="(min-width: 1152px) 1152px, 100vw" />
        <p className="mt-3 text-[13px] text-gray-400">{funnel.caption}</p>
        <StepGrid items={funnel.steps} className="mt-8" />
      </StudySection>

      {/* Chapter 4 - Newsletters and icons */}
      <StudySection id="newsletters">
        <ChapterHeading chapter={brand.chapter} name={brand.name} title={brand.title} lead={brand.lead} accent={ACCENT} />
        <Panel className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-8 lg:gap-12 items-center">
          <div className="flex flex-col gap-4">
            <span className="text-[11px] font-semibold tracking-[0.12em] uppercase" style={{ color: GRAY.text }}>{brand.newsletters.label}</span>
            <PanelTitle>{brand.newsletters.title}</PanelTitle>
            <p className="text-base leading-[1.65] font-light text-body">{brand.newsletters.text}</p>
            <NumberedList items={brand.newsletters.points} />
            <Note>{brand.newsletters.note}</Note>
          </div>
          <div className="flex flex-wrap gap-5 justify-center lg:justify-end items-start">
            {brand.newsletters.previews.map((preview) => (
              <figure key={preview.src} className="flex-1 min-w-[200px] max-w-[300px] flex flex-col gap-2">
                <div className="rounded-xl bg-[#0b0d10] border border-divider">
                  <ScrollPreview {...preview} alt={preview.label} className="h-[420px] md:h-[520px] rounded-xl bg-[#f2f2f2]" />
                </div>
                <Caption>{preview.label}</Caption>
              </figure>
            ))}
          </div>
        </Panel>
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-8 lg:gap-12 items-center">
          <ZoomImage group={icons} index={0} className="h-[280px] md:h-[400px] lg:h-[460px] rounded-xl" />
          <div className="flex flex-col gap-3">
            <BlockLabel>{brand.icons.label}</BlockLabel>
            <h3 className="text-2xl leading-[1.25] font-extrabold text-heading">{brand.icons.title}</h3>
            <p className="text-base leading-[1.65] font-light text-body">{brand.icons.text}</p>
          </div>
        </div>
        <AlsoList label={brand.also.label} items={brand.also.items} />
      </StudySection>

      <NextStudy slug={nextCaseStudy('delaveine')} title={c.next.title} text={c.next.text} />
    </>
  );
};
