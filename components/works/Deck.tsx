'use client';

import Image from 'next/image';
import { useCallback, useEffect, useReducer, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { cn } from '@/lib/utils';
import { ChevronIcon } from './icons';
import { useLightbox } from './Lightbox';

export interface DeckSlide {
  src: string;
  /** Slide name: shown in the overlay, the tabs and the lightbox, alt text */
  label: string;
  /** CSS object-position (center by default) */
  pos?: string;
  fit?: 'cover' | 'contain';
  /** Background behind the image (seen around a contained one) */
  bg?: string;
}

interface DeckProps {
  slides: DeckSlide[];
  /** Auto-advance delay in ms; none: the visitor moves it */
  auto?: number;
  /** Label and progress dots over the bottom of the image */
  overlay?: boolean;
  /** Previous / next buttons, shown on hover */
  arrows?: boolean;
  /** Pill tabs above the image (a before / after switch with two slides) */
  tabs?: boolean;
  /** Thumbnails under the image */
  thumbs?: { className: string; itemClassName: string };
  /** Sizes of the image frame (height, radius, border) */
  className?: string;
  /** next/image sizes of the main image */
  sizes?: string;
  /** Wraps the frame and its thumbnails (grid placement) */
  rootClassName?: string;
  /** Load the first image eagerly (above the fold) */
  priority?: boolean;
}

/** Ticks of the progress bar (ms) */
const TICK = 100;

type DeckState = { index: number; elapsed: number; stopped: boolean };
type DeckAction =
  | { type: 'tick'; auto: number; n: number }
  | { type: 'go'; index: number; n: number }
  | { type: 'sync'; index: number };

// Pure transitions (an updater with side effects would run twice in dev)
const reducer = (state: DeckState, action: DeckAction): DeckState => {
  switch (action.type) {
    case 'tick':
      return state.elapsed + TICK >= action.auto
        ? { ...state, index: (state.index + 1) % action.n, elapsed: 0 }
        : { ...state, elapsed: state.elapsed + TICK };
    case 'go':
      // Picking a slide stops the auto-advance (the visitor is looking)
      return { index: ((action.index % action.n) + action.n) % action.n, elapsed: 0, stopped: true };
    case 'sync':
      return { index: action.index, elapsed: 0, stopped: true };
  }
};

/**
 * Slideshow of the Works pages (one engine for every variant of the
 * mockups): crossfading images, each with its own framing; optional
 * auto-advance with a progress dot, paused on hover or keyboard focus, while
 * the lightbox is open, off screen, and for good once the visitor picks a
 * slide; never with reduced motion. Clicking the image opens the lightbox.
 */
export const Deck = ({
  slides,
  auto,
  overlay = false,
  arrows = false,
  tabs = false,
  thumbs,
  className,
  sizes = '(min-width: 1024px) 66vw, 100vw',
  rootClassName,
  priority = false,
}: DeckProps) => {
  const t = useTranslations('CaseStudy');
  const reduceMotion = usePrefersReducedMotion();
  const lightbox = useLightbox();
  const [{ index, elapsed, stopped }, dispatch] = useReducer(reducer, { index: 0, elapsed: 0, stopped: false });
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const n = slides.length;
  const playing = Boolean(auto) && !stopped && !reduceMotion;

  const go = useCallback((i: number) => dispatch({ type: 'go', index: i, n }), [n]);

  // Only advances while on screen
  useEffect(() => {
    const el = frameRef.current;
    if (!el || !auto) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.3 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [auto]);

  useEffect(() => {
    if (!playing || hovered || lightbox.isOpen || !visible || !auto) return;
    const timer = setInterval(() => dispatch({ type: 'tick', auto, n }), TICK);
    return () => clearInterval(timer);
  }, [playing, hovered, lightbox.isOpen, visible, auto, n]);

  const openLightbox = () => lightbox.open(
    slides.map((s) => ({ src: s.src, label: s.label, bg: s.bg })),
    index,
    { onChange: (i) => dispatch({ type: 'sync', index: i }) }
  );

  const progress = playing && auto ? Math.min(1, elapsed / auto) : 1;
  const current = slides[index];

  return (
    <div className={rootClassName}>
      {tabs && n > 1 && (
        <div role="tablist" className="inline-flex flex-wrap gap-1 p-1 mb-3 rounded-full bg-white/5 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]">
          {slides.map((slide, i) => (
            <button
              key={slide.src}
              type="button"
              role="tab"
              aria-selected={i === index}
              onClick={() => go(i)}
              className={cn(
                'ab-tab px-4 py-2 rounded-full text-[13px] font-medium cursor-pointer focus-visible:outline-2 focus-visible:outline-white/60',
                i === index ? 'bg-white text-black hover:text-black' : 'bg-transparent text-[#9ca3af]'
              )}
            >
              {slide.label}
            </button>
          ))}
        </div>
      )}

      <div
        ref={frameRef}
        role="group"
        aria-roledescription={t('slideshow')}
        aria-label={current.label}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        className={cn('ab-shot relative overflow-hidden bg-[#0b0d10] border border-divider', className)}
      >
        {slides.map((slide, i) => (
          <Image
            key={slide.src}
            src={slide.src}
            alt={i === index ? slide.label : ''}
            aria-hidden={i === index ? undefined : true}
            fill
            sizes={sizes}
            priority={priority && i === 0}
            className="ab-slide"
            style={{
              objectFit: slide.fit ?? 'cover',
              objectPosition: slide.pos ?? 'center',
              background: slide.bg ?? '#0b0d10',
              opacity: i === index ? 1 : 0,
            }}
          />
        ))}
        <button
          type="button"
          onClick={openLightbox}
          aria-label={t('enlarge')}
          className="absolute inset-0 z-2 cursor-zoom-in focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white/60"
        />

        {arrows && n > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label={t('previous')}
              className="ab-nav ab-reveal absolute left-3.5 top-1/2 -mt-5 z-3 size-10 rounded-full flex items-center justify-center text-white bg-black/55 backdrop-blur-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-white/60"
            >
              <ChevronIcon direction="left" />
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label={t('next')}
              className="ab-nav ab-reveal absolute right-3.5 top-1/2 -mt-5 z-3 size-10 rounded-full flex items-center justify-center text-white bg-black/55 backdrop-blur-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-white/60"
            >
              <ChevronIcon direction="right" />
            </button>
          </>
        )}

        {overlay && (
          <div className="absolute inset-x-0 bottom-0 z-3 flex items-center justify-between gap-3 px-4 pt-10 pb-3.5 bg-linear-to-t from-black/75 to-transparent pointer-events-none">
            <span aria-live="polite" className="text-xs font-medium tracking-[0.08em] uppercase text-white">{current.label}</span>
            {n > 1 && (
              <span className="flex items-center gap-1.5 pointer-events-auto">
                {slides.map((slide, i) => (
                  <button
                    key={slide.src}
                    type="button"
                    onClick={() => go(i)}
                    aria-label={slide.label}
                    aria-current={i === index ? 'true' : undefined}
                    className={cn(
                      'ab-thumb relative overflow-hidden h-2 rounded-full transition-[width] duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70',
                      i === index ? 'w-6 bg-white/35' : 'w-2 bg-white/40'
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-y-0 left-0 rounded-full bg-white"
                      style={{
                        width: i === index ? `${Math.round(progress * 100)}%` : '0%',
                        transition: elapsed === 0 ? 'none' : `width ${TICK}ms linear`,
                      }}
                    />
                  </button>
                ))}
              </span>
            )}
          </div>
        )}
      </div>

      {thumbs && n > 1 && (
        <div className={thumbs.className}>
          {slides.map((slide, i) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => go(i)}
              aria-label={slide.label}
              aria-current={i === index ? 'true' : undefined}
              className={cn(
                'ab-thumb relative overflow-hidden p-0 cursor-pointer transition-[opacity,outline-color] duration-250 outline-2',
                i === index ? 'opacity-100 outline-white' : 'opacity-70 outline-transparent',
                thumbs.itemClassName
              )}
            >
              <Image src={slide.src} alt="" fill sizes="160px" className="object-cover" style={{ objectPosition: slide.pos ?? 'center' }} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
