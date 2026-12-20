'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { useTranslations } from 'next-intl';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { cn } from '@/lib/utils';
import { PauseIcon, PlayIcon } from '../icons';
import { useLightbox, type LightboxSlide } from '../Lightbox';

/**
 * Looping, muted video with a pause / play button (WCAG 2.2.2). Plays only
 * while on screen; with reduced motion it stays on its poster until the
 * visitor presses play.
 */
export const AutoVideo = ({ src, poster, label, className, fit = 'cover', style }: {
  src: string;
  poster: string;
  /** Read by screen readers */
  label: string;
  /** Frame size and shape */
  className?: string;
  fit?: 'cover' | 'contain';
  style?: CSSProperties;
}) => {
  const t = useTranslations('CaseStudy');
  const reduceMotion = usePrefersReducedMotion();
  const ref = useRef<HTMLVideoElement>(null);
  // null: not decided by the visitor (autoplay unless reduced motion)
  const [wanted, setWanted] = useState<boolean | null>(null);
  const [visible, setVisible] = useState(false);
  const playing = (wanted ?? !reduceMotion) && visible;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.2 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (playing) el.play().catch(() => {});
    else el.pause();
  }, [playing]);

  const on = wanted ?? !reduceMotion;

  return (
    <div className={cn('relative overflow-hidden bg-[#0b0d10]', className)} style={style}>
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={label}
        className="block size-full"
        style={{ objectFit: fit }}
      />
      <button
        type="button"
        onClick={() => setWanted(!on)}
        aria-label={on ? t('pause') : t('play')}
        aria-pressed={!on}
        className="absolute right-2.5 bottom-2.5 size-8 rounded-full flex items-center justify-center text-white bg-black/55 backdrop-blur-sm hover:bg-black/75 focus-visible:outline-2 focus-visible:outline-white/70 transition-colors cursor-pointer"
      >
        {on ? <PauseIcon size={14} /> : <PlayIcon size={14} />}
      </button>
    </div>
  );
};

export interface ZoomSlide extends LightboxSlide {
  /** Framing in the box (center by default) */
  pos?: string;
  fit?: 'cover' | 'contain';
}

/**
 * Image box that opens the lightbox on its group (the other visuals of the
 * same series, in order). Hover zoom and border as in the mockups.
 */
export const ZoomImage = ({ group, index, className, alt = '', sizes = '(min-width: 1024px) 50vw, 100vw' }: {
  group: ZoomSlide[];
  index: number;
  /** Box size, radius, background */
  className?: string;
  /** Alt text of the image itself (the button already names it) */
  alt?: string;
  sizes?: string;
}) => {
  const t = useTranslations('CaseStudy');
  const lightbox = useLightbox();
  const slide = group[index];
  return (
    <div className="relative">
      <div className={cn('ab-zoom ab-shot relative overflow-hidden border border-divider', className)} style={{ background: slide.bg ?? '#0b0d10' }}>
        <Image src={slide.src} alt={alt} fill sizes={sizes} unoptimized={slide.unoptimized} style={{ objectFit: slide.fit ?? 'cover', objectPosition: slide.pos ?? 'center' }} />
      </div>
      <button
        type="button"
        onClick={() => lightbox.open(group.map(({ src, label, bg, unoptimized }) => ({ src, label, bg, unoptimized })), index)}
        aria-label={t('enlargeItem', { label: slide.label })}
        className="ab-zoomin absolute inset-0 z-2 rounded-xl cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
      />
    </div>
  );
};

/**
 * Tall image (a whole page, an email) in a fixed-height frame the visitor
 * scrolls through. Keyboard: the frame is focusable and scrolls with arrows.
 */
export const ScrollPreview = ({ src, alt, width, height, className, frameClassName }: {
  src: string;
  alt: string;
  /** Intrinsic size of the image */
  width: number;
  height: number;
  /** Frame height and width */
  className?: string;
  /** Optional device bezel around the frame */
  frameClassName?: string;
}) => {
  const preview = (
    <div
      tabIndex={0}
      role="region"
      aria-label={alt}
      className={cn('overflow-y-auto overflow-x-hidden [scrollbar-width:thin] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60', className)}
    >
      <Image src={src} alt={alt} width={width} height={height} sizes="(min-width: 1024px) 40vw, 100vw" className="block w-full h-auto" />
    </div>
  );
  return frameClassName ? <div className={frameClassName}>{preview}</div> : preview;
};

/** Phone bezel around a video or a preview */
export const Phone = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={cn('rounded-[22px] p-[7px] bg-[#15171a] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]', className)}>{children}</div>
);
