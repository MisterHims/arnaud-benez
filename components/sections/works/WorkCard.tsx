import Image from 'next/image';
import type { ReactNode } from 'react';
import { Link } from '@/i18n/navigation';
import { Logo } from '@/components/ui/Logo';
import { cn } from '@/lib/utils';
import { ALL_WORKS_PUBLISHED, caseStudyHref, isPublished } from '@/src/data/caseStudies';
import type { WorkCardData, WorkCardId, WorkCardSize } from '@/src/data/works';

/**
 * Texts of a card (messages: Works.cards.<id>). Tablet and mobile can carry
 * shorter versions; missing ones fall back: mobile → tablet → desktop.
 */
export interface WorkCardTexts {
  title: string;
  titleMobile?: string;
  subtitle?: string;
  subtitleTablet?: string;
  subtitleMobile?: string;
  tags?: string[];
  tagsTablet?: string[];
  tagsMobile?: string[];
  /** Small cards: category shown with the title on hover */
  tag?: string;
  /** Small cards without a logo: text of the pill (the title otherwise) */
  pill?: string;
}

// Breakpoints of the three mockups: mobile below md, tablet md, desktop lg
type ByScreen<T> = { desktop: T; tablet: T; mobile: T };

const byScreen = <T,>(desktop: T, tablet?: T, mobile?: T): ByScreen<T> => ({
  desktop,
  tablet: tablet ?? desktop,
  mobile: mobile ?? tablet ?? desktop,
});

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

/** Renders one element per distinct version, each shown on its screens only */
const Responsive = <T,>({ values, render }: { values: ByScreen<T>; render: (value: T, className?: string) => ReactNode }) => {
  const { desktop, tablet, mobile } = values;
  if (same(desktop, tablet) && same(tablet, mobile)) return render(desktop);
  if (same(tablet, mobile)) return <>{render(mobile, 'lg:hidden')}{render(desktop, 'max-lg:hidden')}</>;
  if (same(desktop, tablet)) return <>{render(mobile, 'md:hidden')}{render(desktop, 'max-md:hidden')}</>;
  return <>{render(mobile, 'md:hidden')}{render(tablet, 'max-md:hidden lg:hidden')}{render(desktop, 'max-lg:hidden')}</>;
};

// Literal classes (Tailwind only generates what it can read in the source).
// Spans in the section's grid (container queries, see Works): every card is
// 1 column wide in the single-column layout, the large ones keep 2 rows
const SIZE: Record<WorkCardSize, string> = {
  large: 'h-full row-span-2 @min-[640px]:col-span-2 border-white/8',
  medium: 'h-full @min-[640px]:col-span-2 border-white/8',
  small: 'h-full border-white/5',
  all: 'h-full border-white/5 bg-card-ground',
};

// 6-column layout: the two large cards, then on their right HeroUI and
// Mon identité, Delaveine below them (2 columns); under all that, the charter
// (3 columns), the tools (2) and "All my work" as the last tile. The order
// classes move cards later, visually only (the reading order stays the data's)
const SIX_COLUMNS: Partial<Record<WorkCardId, string>> = {
  delaveine: '@min-[1400px]:col-span-2 @min-[1400px]:order-1',
  leclercCharter: '@min-[1400px]:col-span-3 @min-[1400px]:order-2',
  leclercTools: '@min-[1400px]:col-span-2 @min-[1400px]:order-2',
  all: '@min-[1400px]:order-2',
};

const IMAGE: Record<WorkCardSize, { className: string; sizes: string }> = {
  large: { className: 'opacity-85', sizes: '(min-width: 1400px) 33vw, (min-width: 640px) 50vw, 100vw' },
  medium: { className: 'opacity-85', sizes: '(min-width: 640px) 50vw, 100vw' },
  small: { className: 'opacity-80', sizes: '(min-width: 1400px) 17vw, (min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw' },
  all: { className: 'opacity-40 grayscale', sizes: '(min-width: 1400px) 17vw, (min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw' },
};

const Arrow = ({ size }: { size: number }) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

/**
 * Works card, three styles: large / medium (tags, title, subtitle, arrow),
 * small (logo pill that fades out on hover while title and tag rise), and
 * "All my work" (black and white). Hover and keyboard-focus effects live in
 * styles/work-cards.css (ab-wc classes).
 *
 * A card is a link only once its page is published: until then, no <a>, no
 * pointer cursor and no arrow button (hover effects kept).
 */
export const WorkCard = ({ card, texts }: { card: WorkCardData; texts: WorkCardTexts }) => {
  const { to, hash } = card;
  const linked = to === 'all' ? ALL_WORKS_PUBLISHED : to !== undefined && isPublished(to);
  const className = cn(
    'ab-wc relative block overflow-hidden border-2 bg-zinc-900 no-underline',
    SIZE[card.size],
    SIX_COLUMNS[card.id as WorkCardId],
    linked && 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60'
  );

  const content = (
    <>
      {/* Decorative: the title is in the card's text */}
      <Image
        src={card.image}
        alt=""
        fill
        sizes={IMAGE[card.size].sizes}
        className={cn('object-cover', IMAGE[card.size].className)}
        style={card.imagePosition ? { objectPosition: card.imagePosition } : undefined}
      />
      {card.size === 'large' || card.size === 'medium'
        ? <FeaturedContent card={card} texts={texts} linked={linked} />
        : card.size === 'small'
          ? <SmallContent card={card} texts={texts} />
          : <AllContent texts={texts} linked={linked} />}
    </>
  );

  return linked && to
    ? <Link href={{ pathname: to === 'all' ? '/case-studies/all' : caseStudyHref(to), hash }} className={className}>{content}</Link>
    : <div className={className}>{content}</div>;
};

/** Large and medium cards: tags, title, subtitle at the bottom, arrow button */
const FeaturedContent = ({ card, texts, linked }: { card: WorkCardData; texts: WorkCardTexts; linked: boolean }) => (
  <>
    <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-black/85 via-black/35 via-45% to-transparent to-75%" />

    {card.logo && (
      <div className="absolute left-5 top-5 lg:left-7 lg:top-7 z-20 flex items-center bg-white text-black px-4 py-1.5 rounded-full">
        <Logo name={card.logo} role="img" aria-label={card.logo === 'Leclerc' ? 'E.Leclerc' : card.logo} className="block w-28 h-auto" />
      </div>
    )}

    {/* Room kept on the right for the arrow button, when there is one */}
    <div className={cn('absolute left-5 bottom-5 lg:left-7 lg:bottom-7 z-20', linked ? 'right-[76px] lg:right-[84px]' : 'right-5 lg:right-7')}>
      <Responsive
        values={byScreen(texts.tags ?? [], texts.tagsTablet, texts.tagsMobile)}
        render={(tags, visibility) => tags.length > 0 && (
          <div key={visibility} className={cn('flex flex-wrap gap-1.5 mb-3', visibility)}>
            {tags.map((tag, index) => (
              <span
                key={tag}
                className={cn(
                  'font-mono text-[11px] uppercase tracking-[0.08em] px-2 py-1 rounded backdrop-blur-sm',
                  index === 0 ? 'bg-white text-black' : 'bg-black/55 text-gray-300'
                )}
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      />
      {/* Medium cards are a single 200px row: their title one notch down */}
      <h3 className={cn('mb-1.5 text-[22px] leading-[1.15] font-bold text-white', card.size === 'medium' ? 'lg:text-[26px]' : 'lg:text-[30px]')}>
        <Responsive
          values={byScreen(texts.title, undefined, texts.titleMobile)}
          render={(title, visibility) => <span key={visibility} className={visibility}>{title}</span>}
        />
      </h3>
      <Responsive
        values={byScreen(texts.subtitle, texts.subtitleTablet, texts.subtitleMobile)}
        render={(subtitle, visibility) => (
          <p key={visibility} className={cn('text-sm lg:text-base leading-[1.4] font-light text-gray-300', visibility)}>{subtitle}</p>
        )}
      />
    </div>

    {linked && (
      <div aria-hidden="true" className="ab-next absolute right-5 bottom-5 lg:right-7 lg:bottom-7 z-30 size-11 rounded-full bg-white/12 border border-white/15 backdrop-blur-md flex items-center justify-center text-white">
        <Arrow size={20} />
      </div>
    )}
  </>
);

/** Small cards: logo pill in the middle; on hover, it fades out while the
 *  title and its tag rise at the bottom left */
const SmallContent = ({ card, texts }: { card: WorkCardData; texts: WorkCardTexts }) => (
  <>
    <div aria-hidden="true" className="absolute inset-0 bg-black/20" />

    {/* Same name as the title: hidden from screen readers */}
    <div aria-hidden="true" className="ab-wc-logo absolute inset-0 z-10 flex items-center justify-center">
      <span className="flex items-center bg-white text-black px-5 py-2 rounded-full font-bold text-sm shadow-xl">
        {card.logo ? <Logo name={card.logo} className="block w-28 h-auto" /> : (texts.pill ?? texts.title)}
      </span>
    </div>

    {/* Read by screen readers even while faded out */}
    <div className="ab-wc-reveal absolute left-6 bottom-6 z-20">
      <h3 className="mb-1 text-xl leading-normal font-bold text-white">{texts.title}</h3>
      {texts.tag && (
        <span className="block w-fit font-mono text-xs uppercase tracking-[0.05em] text-gray-300 bg-black/60 px-2 py-1 rounded">
          {texts.tag}
        </span>
      )}
    </div>
  </>
);

/** "All my work": black and white image, title and subtitle at the bottom
 *  (arrow at the bottom right, top left on phones) */
const AllContent = ({ texts, linked }: { texts: WorkCardTexts; linked: boolean }) => (
  <>
    <div aria-hidden="true" className="absolute inset-0 bg-black/20" />

    <div className={cn('absolute left-4 right-4 bottom-4 md:left-6 md:bottom-6 z-20', linked ? 'md:right-[76px]' : 'md:right-6')}>
      <h3 className="mb-1 text-[17px] leading-[1.2] md:text-2xl md:leading-[1.25] font-bold text-white">{texts.title}</h3>
      <Responsive
        values={byScreen(texts.subtitle, undefined, texts.subtitleMobile)}
        render={(subtitle, visibility) => (
          <p key={visibility} className={cn('text-xs md:text-sm font-light text-gray-300', visibility)}>{subtitle}</p>
        )}
      />
    </div>

    {linked && (
      <div aria-hidden="true" className="absolute left-4 top-4 size-8 md:left-auto md:top-auto md:right-6 md:bottom-6 md:size-10 z-30 rounded-full bg-white/10 border border-white/10 backdrop-blur-md flex items-center justify-center text-white">
        <span className="md:hidden"><Arrow size={16} /></span>
        <span className="max-md:hidden"><Arrow size={20} /></span>
      </div>
    )}
  </>
);
