import { Deck } from '../Deck';
import {
  AlsoList, BlockLabel, Caption, ChapterHeading, FactsCard, LoopFlow, Note, NumberedList, Panel, PanelLabel, PanelTitle,
  Prose, SectionHeading, StepGrid, StudyFacts, StudyKicker, StudyLead, StudySection, StudyTitle, Summary, TextWithAside, TileGrid,
  type Accent,
} from '../study/blocks';
import { AutoVideo, Phone, ScrollPreview, ZoomImage, type ZoomSlide } from '../study/media';
import { ChapterCards, NextStudy } from '../study/navigation';
import { nextCaseStudy } from '@/src/data/caseStudies';
import type { LeclercContent } from '@/src/content/works/voyages-leclerc/fr';

const ACCENT: Accent = { text: '#8fbaf5', soft: 'rgba(47,128,237,0.14)' };

const notDraft = <T extends { draft?: boolean }>(item: T) => !item.draft;

/** Voyages E.Leclerc: one page, three chapters (#site, #charte, #outils) */
export const LeclercStudy = ({ c }: { c: LeclercContent }) => {
  const { site, charter, tools } = c;
  const vh = site.videoHero;

  // Lightbox series (contained, framed from the top left as in the mockup)
  const velhero: ZoomSlide[] = [{ src: vh.before.src, label: vh.before.label, fit: 'cover', pos: 'center top' }];
  const loader: ZoomSlide[] = [{ src: site.loader.inSite.src, label: site.loader.inSite.label, bg: '#ffffff', fit: 'contain' }];
  const decisions: ZoomSlide[] = charter.decisions.map((d) => ({ src: d.src, label: d.title, bg: '#f2f2f2', pos: d.pos }));
  const pages: ZoomSlide[] = charter.pages.map((p) => ({ src: p.src, label: p.label, bg: '#f2f2f2' }));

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
        <div className="mt-16">
          <BlockLabel className="mb-2">{c.context.career.label}</BlockLabel>
          <p className="max-w-[760px] mb-6 text-base md:text-lg leading-[1.65] font-light text-body">{c.context.career.text}</p>
          <TileGrid items={c.context.career.steps.filter(notDraft)} />
        </div>
        <ChapterCards items={c.context.chapters} accent={ACCENT} />
      </StudySection>

      {/* Chapter 1 - The website */}
      <StudySection id="site" className="md:mb-[140px]">
        <ChapterHeading chapter={site.chapter} name={site.name} title={site.title} lead={site.lead} accent={ACCENT} />
        <p className="max-w-[760px] mb-8 text-base md:text-lg leading-[1.65] font-light text-body">{site.text}</p>
        <Deck slides={site.beforeAfter} tabs className="h-[280px] md:h-[440px] lg:h-[560px] rounded-2xl" sizes="(min-width: 1152px) 1152px, 100vw" />
        <p className="mt-3 mb-12 text-[13px] text-gray-400">{site.beforeAfterCaption}</p>
        <StepGrid items={site.steps} />

        <div className="mt-14">
          <BlockLabel className="mb-2">{site.figma.label}</BlockLabel>
          <p className="max-w-[760px] mb-6 text-base leading-[1.65] font-light text-body">{site.figma.text}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {site.figma.previews.map((preview) => (
              <div key={preview.src} className="flex flex-col gap-2.5">
                <ScrollPreview
                  src={preview.src}
                  alt={preview.alt}
                  width={preview.width}
                  height={preview.height}
                  className="h-[300px] md:h-[380px] rounded-xl bg-white border border-divider"
                />
                <span className="flex justify-between text-xs tracking-[0.08em] uppercase text-gray-400">
                  <span>{preview.title}</span>
                  <span className="text-gray-500">{site.figma.tool}</span>
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* The new video hero */}
        <div className="mt-[72px]">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-6 lg:gap-12 items-end mb-6">
            <div className="flex flex-col gap-3.5">
              <BlockLabel>{vh.label}</BlockLabel>
              <span className="text-[26px] md:text-[30px] leading-[1.15] font-extrabold tracking-[-0.02em] text-heading text-balance">{vh.title}</span>
            </div>
            <p className="text-base leading-[1.65] font-light text-body">{vh.text}</p>
          </div>
          <figure className="flex flex-col gap-2">
            <AutoVideo {...vh.video} className="rounded-2xl border border-divider aspect-[1440/486]" />
            <Caption>{vh.videoCaption}</Caption>
          </figure>
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 items-center">
            <figure className="flex flex-col gap-2">
              <ZoomImage group={velhero} index={0} alt={vh.before.alt} className="rounded-xl aspect-[1440/643]" />
              <Caption>{vh.beforeCaption}</Caption>
            </figure>
            <div className="flex flex-col gap-3.5">
              <BlockLabel>{vh.changesLabel}</BlockLabel>
              <NumberedList items={vh.changes} size="sm" />
            </div>
          </div>
          <StepGrid items={vh.work} columns={3} className="mt-8" />
          <Panel className="mt-6 bg-[#0a0c0f] rounded-2xl px-6 md:px-8 py-7">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
              <div className="flex flex-col gap-3.5">
                <BlockLabel>{vh.weight.label}</BlockLabel>
                <div className="flex flex-col gap-2.5">
                  {vh.weight.rows.map((row) => (
                    <div key={row.label} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_56px] sm:grid-cols-[170px_1fr_56px] gap-3 items-center">
                      <span className="text-[13px] text-soft">{row.label}</span>
                      {row.width === null
                        ? <span className="text-xs text-gray-500">{vh.weight.offScale}</span>
                        : <span aria-hidden="true" className="h-2.5 rounded-full bg-linear-90 from-[#00a4e0] to-[#005aba]" style={{ width: `${row.width}%` }} />}
                      <span className="text-[13px] font-semibold text-right text-heading">{row.value}</span>
                    </div>
                  ))}
                </div>
                <Note>{vh.weight.note}</Note>
              </div>
              <div className="flex flex-col gap-3.5">
                <BlockLabel>{vh.quality.label}</BlockLabel>
                <NumberedList items={vh.quality.items} size="sm" />
              </div>
            </div>
          </Panel>
        </div>

        {/* The loader */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 lg:gap-12 items-center">
          <div className="flex flex-col gap-4">
            <BlockLabel>{site.loader.label}</BlockLabel>
            <span className="text-2xl md:text-[26px] leading-[1.2] font-extrabold tracking-[-0.02em] text-heading">{site.loader.title}</span>
            <p className="text-base leading-[1.65] font-light text-body">{site.loader.text}</p>
            <NumberedList items={site.loader.items} />
          </div>
          <div className="flex flex-col sm:flex-row gap-6 items-start">
            <figure className="flex flex-col gap-2">
              <AutoVideo {...site.loader.video} fit="contain" className="size-[240px] rounded-2xl border border-divider bg-white" />
              <Caption>{site.loader.videoCaption}</Caption>
            </figure>
            <figure className="flex-1 min-w-0 w-full flex flex-col gap-2">
              <ZoomImage group={loader} index={0} className="h-[240px] rounded-2xl" />
              <Caption>{site.loader.inSiteCaption}</Caption>
            </figure>
          </div>
        </div>

        <div className="mt-14">
          <BlockLabel className="mb-5">{site.loop.label}</BlockLabel>
          <LoopFlow items={site.loop.steps} againLabel={site.loop.again} />
        </div>
      </StudySection>

      {/* Chapter 2 - The guidelines */}
      <StudySection id="charte" className="md:mb-[140px]">
        <ChapterHeading chapter={charter.chapter} name={charter.name} title={charter.title} lead={charter.lead} accent={ACCENT} />
        <TextWithAside aside={<FactsCard items={charter.facts} />} className="mb-14">
          <Prose paragraphs={[charter.text]} />
        </TextWithAside>
        <BlockLabel className="mb-2">{charter.decisionsLabel}</BlockLabel>
        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-12">
          {charter.decisions.map((decision, i) => (
            <div key={decision.title} className="flex flex-col gap-3.5">
              <ZoomImage group={decisions} index={i} className="h-[220px] md:h-[260px] lg:h-[312px] rounded-xl" />
              <div className="flex flex-col gap-1.5">
                <span className="flex items-start gap-2.5">
                  <span className="shrink-0 text-xs leading-6 tracking-[0.12em] text-gray-400">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-lg leading-6 font-bold text-heading">{decision.title}</span>
                </span>
                <p className="text-[15px] leading-[1.65] font-light text-soft">{decision.text}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-[72px]">
          <BlockLabel className="mb-4">{charter.pagesLabel}</BlockLabel>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {charter.pages.map((page, i) => (
              <ZoomImage key={page.label} group={pages} index={i} className="h-[120px] md:h-[156px] rounded-[10px]" sizes="(min-width: 768px) 25vw, 50vw" />
            ))}
          </div>
        </div>
      </StudySection>

      {/* Chapter 3 - The tools */}
      <StudySection id="outils">
        <ChapterHeading chapter={tools.chapter} name={tools.name} title={tools.title} lead={tools.lead} accent={ACCENT} />
        <p className="max-w-[760px] mb-10 text-base md:text-lg leading-[1.65] font-light text-body">{tools.text}</p>

        <Panel className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-8 lg:gap-12 items-center">
          <div className="flex flex-col gap-4">
            <span className="flex flex-wrap items-center gap-2.5">
              <PanelLabel accent={ACCENT}>{tools.video.label}</PanelLabel>
              <span className="text-[11px] font-medium text-gray-300 px-2 py-[3px] rounded-full bg-white/6">{tools.video.badge}</span>
            </span>
            <PanelTitle>{tools.video.title}</PanelTitle>
            <p className="text-base leading-[1.65] font-light text-body">{tools.video.text}</p>
            <NumberedList items={tools.video.steps} className="mt-2" />
            <Note>{tools.video.note}</Note>
          </div>
          {/* Same height for both formats: widths in the 440:140 ratio */}
          <div className="flex gap-4 items-end justify-end">
            <figure className="flex-[440] min-w-0 max-w-[440px] flex flex-col gap-2">
              <AutoVideo {...tools.video.landscape} className="w-full aspect-[440/248] rounded-xl border border-divider" />
              <Caption>{tools.video.landscape.label}</Caption>
            </figure>
            <figure className="flex-[140] min-w-0 max-w-[140px] flex flex-col gap-2">
              <AutoVideo {...tools.video.portrait} className="w-full aspect-[140/248] rounded-xl border border-divider" />
              <Caption>{tools.video.portrait.label}</Caption>
            </figure>
          </div>
        </Panel>

        <Panel className="mt-8 grid grid-cols-1 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-8 lg:gap-12 items-center">
          <div className="flex flex-wrap gap-5 items-end max-lg:order-last">
            <figure className="flex-1 min-w-[220px] max-w-[400px] flex flex-col gap-2">
              <div className="rounded-xl bg-[#0b0d10] border border-divider">
                <ScrollPreview {...tools.emailing.desktop} alt={tools.emailing.desktop.label} className="h-[420px] md:h-[520px] rounded-xl bg-[#f2f2f2]" />
              </div>
              <Caption>{tools.emailing.desktop.label}</Caption>
            </figure>
            <figure className="flex flex-col gap-2">
              <Phone className="rounded-[28px] p-2.5">
                <ScrollPreview {...tools.emailing.mobile} alt={tools.emailing.mobile.label} className="w-[200px] h-[420px] rounded-[20px] bg-[#f2f2f2]" />
              </Phone>
              <Caption>{tools.emailing.mobile.label}</Caption>
            </figure>
          </div>
          <div className="flex flex-col gap-4">
            <PanelLabel accent={ACCENT}>{tools.emailing.label}</PanelLabel>
            <PanelTitle>{tools.emailing.title}</PanelTitle>
            <Prose paragraphs={tools.emailing.paragraphs} size="md" />
            <NumberedList items={tools.emailing.steps} className="mt-2" />
            <Note>{tools.emailing.note}</Note>
          </div>
        </Panel>

        <Panel className="mt-8 grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-8 lg:gap-12 items-center">
          <div className="flex flex-col gap-4">
            <PanelLabel accent={ACCENT}>{tools.live.label}</PanelLabel>
            <PanelTitle>{tools.live.title}</PanelTitle>
            <p className="text-base leading-[1.65] font-light text-body">{tools.live.text}</p>
            <NumberedList items={tools.live.steps} className="mt-2" />
            <Note>{tools.live.note}</Note>
          </div>
          <div className="flex gap-3 md:gap-4 justify-center lg:justify-end items-end">
            {tools.live.videos.map((video) => (
              <figure key={video.src} className="flex-1 min-w-0 max-w-[164px] flex flex-col gap-2">
                <Phone>
                  <AutoVideo {...video} className="w-full aspect-[150/267] rounded-2xl" />
                </Phone>
                <Caption>{video.label}</Caption>
              </figure>
            ))}
          </div>
        </Panel>

        <AlsoList label={tools.also.label} items={tools.also.items} />
      </StudySection>

      <NextStudy slug={nextCaseStudy('voyages-leclerc')} title={c.next.title} text={c.next.text} />
    </>
  );
};
