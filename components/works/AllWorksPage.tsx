import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { Logo } from '@/components/ui/Logo';
import { Link } from '@/i18n/navigation';
import { cn } from '@/lib/utils';
import { caseStudyHref, isPublished } from '@/src/data/caseStudies';
import type { AllWorksContent, ClientGroup, PersonalCard, StudyCard } from '@/src/content/works/all/types';
import { ContactCta } from './ContactCta';
import { Deck } from './Deck';
import { ArrowIcon } from './icons';
import { Mosaic } from './Mosaic';
import { ArrowLabel, CardGlow, ChipList, Eyebrow, MetaList, MonoTag, SectionHeader } from './primitives';
import { StudyLink } from './StudyLink';

const notDraft = <T extends { draft?: boolean }>(item: T) => !item.draft;

/** Card of the case studies grid: image band, tag and period, title, text, role */
const CaseCard = ({ card, cta }: { card: StudyCard; cta: string }) => (
  <StudyLink to={card.link} className="ab-card flex flex-col rounded-2xl overflow-hidden border-2 border-white/5 bg-card-ground">
    <div
      className={cn(
        'relative grid gap-0.5 bg-black',
        card.images.length > 1 && 'grid-cols-2',
        card.imageHeight === 'tall' ? 'h-[200px] md:h-[280px]' : 'h-[200px] md:h-[240px]'
      )}
    >
      {card.images.map((image, i) => (
        <div key={image.src} className="ab-zoom relative overflow-hidden" style={{ background: image.bg ?? '#0b0d10' }}>
          <Image src={image.src} alt={image.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" style={{ objectPosition: image.pos ?? 'center' }} />
          {image.label && (
            <span className={cn(
              'absolute left-3 bottom-3 px-2 py-1 rounded-full text-[11px] font-medium uppercase tracking-[0.08em]',
              // The last one ("today") stands out
              i === card.images.length - 1 ? 'bg-white text-black' : 'bg-black/70 text-white'
            )}>
              {image.label}
            </span>
          )}
        </div>
      ))}
    </div>
    <div className="relative grow flex flex-col gap-3 px-6 md:px-7 pt-6 pb-7">
      <CardGlow />
      <div className="relative flex flex-wrap items-center justify-between gap-3">
        <MonoTag>{card.tag}</MonoTag>
        <span className="text-[13px] font-light text-gray-400 whitespace-nowrap">{card.period}</span>
      </div>
      <h3 className="relative text-xl md:text-2xl leading-[1.25] font-bold text-white text-balance">{card.title}</h3>
      <p className="relative text-[15px] leading-[1.6] font-light text-body">{card.text}</p>
      <span className="relative text-[13px] font-light text-gray-400">{card.role}</span>
      {isPublished(card.link.slug) && (
        <div className="relative mt-auto pt-2"><ArrowLabel>{cta}</ArrowLabel></div>
      )}
    </div>
  </StudyLink>
);

/** One client: logo, name, text and facts on the left; its case studies and "also made" tiles on the right */
const Client = ({ group, alsoMadeLabel, caseStudyLabel, last }: { group: ClientGroup; alsoMadeLabel: string; caseStudyLabel: string; last: boolean }) => {
  const studies = group.studies.filter(notDraft);
  const alsoMade = (group.alsoMade ?? []).filter(notDraft);
  return (
    <div className={cn('grid grid-cols-1 lg:grid-cols-[340px_minmax(0,1fr)] gap-x-14 gap-y-8 py-10 md:py-14', !last && 'border-b border-divider')}>
      <div>
        {group.logo && (
          <div className="h-10 flex items-center mb-5 text-white">
            <Logo name={group.logo.name} role="img" aria-label={group.logo.label} className="block w-auto" style={{ height: group.logo.height }} />
          </div>
        )}
        <h3 className="mb-3 text-[28px] md:text-[32px] leading-[1.1] font-extrabold tracking-[-0.02em] text-heading">{group.name}</h3>
        <p className="mb-5 text-[15px] leading-[1.6] font-light text-soft">{group.text}</p>
        <MetaList items={group.meta} />
      </div>
      <div className="flex flex-col gap-8">
        {studies.length > 0 && (
          <div>
            <Eyebrow className="mb-3.5">{group.caseStudiesLabel}</Eyebrow>
            <div className="flex flex-col gap-2.5">
              {studies.map((study) => (
                <StudyLink
                  key={study.title}
                  to={study.link}
                  className="ab-card flex flex-wrap sm:flex-nowrap items-center justify-between gap-x-4 gap-y-2 px-5 py-4 rounded-xl bg-white/4 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]"
                >
                  <span className="flex flex-col gap-0.5">
                    <span className="text-base font-semibold text-white">{study.title}</span>
                    <span className="text-[13px] font-light text-gray-400">{study.subtitle}</span>
                  </span>
                  {isPublished(study.link.slug) && (
                    <span className="ab-arrow flex items-center gap-2 text-xs font-medium uppercase tracking-[0.1em] text-white whitespace-nowrap">
                      {caseStudyLabel} <ArrowIcon />
                    </span>
                  )}
                </StudyLink>
              ))}
            </div>
          </div>
        )}
        {alsoMade.length > 0 && (
          <div>
            {studies.length > 0 && <Eyebrow className="mb-3.5">{alsoMadeLabel}</Eyebrow>}
            <Mosaic
              items={alsoMade}
              className="grid-cols-1 sm:grid-cols-2 md:grid-cols-3"
              tileClassName={group.tileHeight === 200 ? 'h-[200px]' : 'h-[170px]'}
            />
          </div>
        )}
      </div>
    </div>
  );
};

const Personal = ({ card }: { card: PersonalCard }) => {
  const linked = card.link && isPublished(card.link.slug);
  const body = (
    <>
      <div className="ab-zoom relative h-[200px] overflow-hidden" style={{ background: card.bg ?? '#0b0d10' }}>
        <Image src={card.image} alt="" fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
      </div>
      <div className="relative grow flex flex-col gap-3 px-[22px] pt-5 pb-[22px]">
        <CardGlow />
        <div className="relative flex flex-wrap items-center justify-between gap-3">
          <MonoTag>{card.tag}</MonoTag>
          <span className="text-[13px] font-light text-gray-400 whitespace-nowrap">{card.period}</span>
        </div>
        <h3 className="relative text-xl leading-[1.25] font-bold text-white">{card.title}</h3>
        <p className="relative text-[15px] leading-[1.6] font-light text-body">{card.text}</p>
        <span className="relative text-[13px] font-light text-gray-400">{card.role}</span>
        {linked && card.linkLabel && <div className="relative mt-auto pt-2"><ArrowLabel>{card.linkLabel}</ArrowLabel></div>}
      </div>
    </>
  );
  const className = 'ab-card flex flex-col rounded-2xl overflow-hidden border-2 border-white/5 bg-card-ground';
  return linked && card.link
    ? <Link href={{ pathname: caseStudyHref(card.link.slug), hash: card.link.hash }} className={className}>{body}</Link>
    : <article className={className}>{body}</article>;
};

/** "All my work": case studies first, then everything else client by client */
export const AllWorksPage = async ({ content }: { content: AllWorksContent }) => {
  const t = await getTranslations('CaseStudy');
  const { caseStudies, clients, personal, school } = content;
  const featured = caseStudies.featured;

  return (
    <>
      <h1 className="mb-6 text-[44px] md:text-7xl xl:text-8xl leading-none font-black tracking-[-0.025em] text-heading text-balance">{content.title}</h1>
      <p className="mb-8 max-w-[680px] text-base md:text-lg leading-[1.625] font-extralight text-gray-300">{content.intro}</p>
      <nav aria-label={t('toc')} className="mb-20 md:mb-24 flex flex-wrap gap-2">
        {content.toc.map((item) => (
          <a
            key={item.label}
            href={`#${item.target}`}
            className="h-[34px] px-3.5 inline-flex items-center rounded-full bg-white/5 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)] text-sm text-body hover:text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white/60 transition-colors"
          >
            {item.label}
          </a>
        ))}
      </nav>

      {/* 01 - Case studies */}
      <section className="mb-24 md:mb-[120px]">
        <SectionHeader id="etudes-de-cas" eyebrow={caseStudies.eyebrow} title={caseStudies.title} intro={caseStudies.intro} />

        <article className="ab-card grid grid-cols-1 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] rounded-2xl overflow-hidden border-2 border-white/5 bg-card-ground">
          <Deck
            slides={featured.slides}
            auto={5000}
            overlay
            arrows
            priority
            rootClassName="grid grid-rows-[minmax(0,1fr)_auto] gap-0.5 bg-black"
            className="h-[260px] md:h-[340px] lg:h-full lg:min-h-[420px] rounded-none border-[#1b1d20]"
            sizes="(min-width: 1024px) 60vw, 100vw"
            thumbs={{ className: 'grid grid-cols-5 gap-0.5', itemClassName: 'h-16 md:h-[110px] -outline-offset-2' }}
          />
          <div className="relative p-6 md:p-10 flex flex-col gap-[18px]">
            <CardGlow />
            <div className="relative flex flex-wrap items-center gap-3">
              <MonoTag>{featured.tag}</MonoTag>
              <Eyebrow>{featured.badge}</Eyebrow>
            </div>
            <h3 className="relative text-[30px] md:text-[40px] leading-[1.1] font-extrabold tracking-[-0.02em] text-heading text-balance">{featured.title}</h3>
            <p className="relative text-base md:text-[17px] leading-[1.6] font-extralight text-gray-300">{featured.text}</p>
            <MetaList items={featured.meta.filter(notDraft)} className="relative" />
            <ChipList items={featured.chips} className="relative" />
            {isPublished(featured.link.slug) && (
              <div className="relative mt-auto">
                <Link
                  href={caseStudyHref(featured.link.slug)}
                  className="ab-btn inline-flex items-center gap-3 h-11 px-6 rounded-full bg-gray-300 text-black text-[13px] font-medium uppercase tracking-[0.1em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
                >
                  <ArrowIcon size={18} />
                  <span className="relative top-px">{t('readCaseStudy')}</span>
                </Link>
              </div>
            )}
          </div>
        </article>

        {caseStudies.rows.map((row, i) => (
          <div key={i} className="mt-5 md:mt-6 grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
            {row.filter(notDraft).map((card) => <CaseCard key={card.title} card={card} cta={t('readCaseStudy')} />)}
          </div>
        ))}
      </section>

      {/* 02 - Client by client */}
      <section className="mb-24 md:mb-[120px]">
        <SectionHeader id="clients" eyebrow={clients.eyebrow} title={clients.title} intro={clients.intro} />
        <div className="border-t border-divider">
          {clients.groups.map((group, i) => (
            <Client key={group.name} group={group} alsoMadeLabel={clients.alsoMadeLabel} caseStudyLabel={t('caseStudy')} last={i === clients.groups.length - 1} />
          ))}
        </div>
      </section>

      {/* 03 - Personal projects */}
      <section className="mb-24 md:mb-[120px]">
        <SectionHeader id="personnels" eyebrow={personal.eyebrow} title={personal.title} intro={personal.intro} />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {personal.cards.filter(notDraft).map((card) => <Personal key={card.title} card={card} />)}
        </div>
      </section>

      {/* 04 - School */}
      <section className="mb-24">
        <SectionHeader id="ecole" eyebrow={school.eyebrow} title={school.title} intro={school.intro} />
        <Mosaic items={school.items.filter(notDraft)} className="grid-cols-1 sm:grid-cols-2 md:grid-cols-3" tileClassName="h-[220px]" />
      </section>

      <ContactCta />
    </>
  );
};
