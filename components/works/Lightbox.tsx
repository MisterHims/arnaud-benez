'use client';

import Image from 'next/image';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { useTranslations } from 'next-intl';
import { ChevronIcon, CloseIcon } from './icons';

export interface LightboxSlide {
  src: string;
  /** Read by screen readers and shown in the lightbox header */
  label: string;
  /** Background behind a contained image (white for print documents) */
  bg?: string;
  /** Served as is, without Next.js optimization (already optimized files) */
  unoptimized?: boolean;
}

interface OpenOptions {
  /** Called when the visitor moves to another visual (keeps a slideshow in sync) */
  onChange?: (index: number) => void;
}

interface LightboxApi {
  open: (slides: LightboxSlide[], index: number, options?: OpenOptions) => void;
  isOpen: boolean;
}

const LightboxContext = createContext<LightboxApi | null>(null);

export const useLightbox = () => {
  const api = useContext(LightboxContext);
  if (!api) throw new Error('useLightbox must be used inside <LightboxProvider>');
  return api;
};

/**
 * Full-screen viewer for the Works pages: label and counter, previous /
 * next, Escape to close, arrows to browse, focus kept inside and handed back
 * to the button that opened it. One per page (provider in the page shell).
 */
export const LightboxProvider = ({ children }: { children: ReactNode }) => {
  const t = useTranslations('CaseStudy');
  const [state, setState] = useState<{ slides: LightboxSlide[]; index: number } | null>(null);
  const optionsRef = useRef<OpenOptions>({});
  const openerRef = useRef<HTMLElement | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const open = useCallback((slides: LightboxSlide[], index: number, options: OpenOptions = {}) => {
    openerRef.current = document.activeElement as HTMLElement | null;
    optionsRef.current = options;
    setState({ slides, index });
  }, []);

  const close = useCallback(() => setState(null), []);

  // The slideshow is told outside the state update (updating another
  // component while computing this one's state is not allowed)
  const go = useCallback((delta: number) => {
    if (!state) return;
    const n = state.slides.length;
    const index = (((state.index + delta) % n) + n) % n;
    setState({ ...state, index });
    optionsRef.current.onChange?.(index);
  }, [state]);

  const isOpen = state !== null;

  // Open: no page scroll behind, focus on the close button; closed: focus
  // back to the opener
  useEffect(() => {
    if (!isOpen) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = 'hidden';
    closeRef.current?.focus();
    const opener = openerRef.current;
    return () => {
      root.style.overflow = previous;
      opener?.focus?.();
    };
  }, [isOpen]);

  // Keyboard: Escape, arrows, and Tab kept inside the dialog
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
      else if (e.key === 'Tab' && dialogRef.current) {
        const focusable = [...dialogRef.current.querySelectorAll<HTMLElement>('button')];
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, close, go]);

  const api = useMemo(() => ({ open, isOpen }), [open, isOpen]);
  const slide = state?.slides[state.index];
  const multi = (state?.slides.length ?? 0) > 1;

  return (
    <LightboxContext.Provider value={api}>
      {children}
      {state && slide && createPortal(
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={slide.label}
          className="fixed inset-0 z-1000 flex flex-col bg-black/94"
        >
          <div className="flex items-center justify-between gap-4 px-4 md:px-6 py-4 text-white">
            <span className="text-[13px] font-medium tracking-[0.08em] uppercase">
              {slide.label}
              {multi && <span className="ml-3 text-gray-400">{state.index + 1} / {state.slides.length}</span>}
            </span>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label={t('close')}
              className="ab-lb-btn shrink-0 size-10 rounded-full flex items-center justify-center text-white bg-white/10 cursor-pointer focus-visible:outline-2 focus-visible:outline-white/60"
            >
              <CloseIcon />
            </button>
          </div>
          <div className="relative flex-1 min-h-0 px-4 md:px-[88px] pb-8">
            {/* Click outside the image closes */}
            <button type="button" tabIndex={-1} aria-hidden="true" onClick={close} className="absolute inset-0 cursor-default" />
            <div className="relative size-full pointer-events-none">
              <Image
                key={slide.src}
                src={slide.src}
                alt={slide.label}
                fill
                sizes="100vw"
                unoptimized={slide.unoptimized}
                className="object-contain rounded-lg"
                style={slide.bg ? { background: 'transparent' } : undefined}
              />
            </div>
            {multi && (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label={t('previous')}
                  className="ab-lb-btn absolute left-2 md:left-6 top-1/2 -mt-10 size-12 rounded-full flex items-center justify-center text-white bg-white/10 cursor-pointer focus-visible:outline-2 focus-visible:outline-white/60"
                >
                  <ChevronIcon direction="left" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label={t('next')}
                  className="ab-lb-btn absolute right-2 md:right-6 top-1/2 -mt-10 size-12 rounded-full flex items-center justify-center text-white bg-white/10 cursor-pointer focus-visible:outline-2 focus-visible:outline-white/60"
                >
                  <ChevronIcon direction="right" />
                </button>
              </>
            )}
          </div>
        </div>,
        document.body
      )}
    </LightboxContext.Provider>
  );
};
