'use client';

import { useEffect, useLayoutEffect } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { getPathname } from '@/i18n/navigation';
import { SECTION_IDS, SECTION_TITLE_NAMESPACE, type SectionId } from '@/src/data/sections';

/** A section is "current" once its top passes this line (fraction of the viewport). */
const ACTIVE_LINE = 0.35;
/** Position within the current section, kept across a language switch. */
const OFFSET_SESSION_KEY = 'ab:section-offset';

/** The section being read (its top past ACTIVE_LINE), or null on the hero */
export const currentSection = (): SectionId | null => {
  let current: SectionId | null = null;
  for (const id of SECTION_IDS) {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= window.innerHeight * ACTIVE_LINE) current = id;
  }
  return current;
};

/**
 * Call right before switching language: the texts differ in length, so the
 * same scroll position would land elsewhere. The new page restores the
 * position relative to the section being read instead.
 */
export const rememberSectionOffset = () => {
  const section = currentSection();
  const el = section && document.getElementById(section);
  if (!el) return;
  try {
    sessionStorage.setItem(OFFSET_SESSION_KEY, JSON.stringify({ section, offset: -el.getBoundingClientRect().top }));
  } catch {
    // Storage unavailable: the section top is used instead
  }
};

const takeSectionOffset = (section: SectionId): number | null => {
  try {
    const saved = JSON.parse(sessionStorage.getItem(OFFSET_SESSION_KEY) ?? 'null');
    sessionStorage.removeItem(OFFSET_SESSION_KEY);
    return saved?.section === section && typeof saved.offset === 'number' ? saved.offset : null;
  } catch {
    return null;
  }
};

/**
 * Keeps the address bar (and the tab title) on the section being read
 * ("/fr/qui-suis-je", "/en/who-i-am"…) without navigating, so the URL can be
 * shared as is. On load, a section URL opens the page right on that section.
 */
export const useSectionUrl = (initialSection?: SectionId) => {
  const locale = useLocale();
  const t = useTranslations();

  // Opening a section link: jump to it before the first paint (the hero
  // starts landed, see Home). After a language switch, back to the same
  // spot within the section.
  useLayoutEffect(() => {
    if (!initialSection) return;
    const el = document.getElementById(initialSection);
    if (!el) return;
    const offset = takeSectionOffset(initialSection);
    if (offset !== null) {
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + offset, behavior: 'instant' });
    } else if (currentSection() !== initialSection) {
      el.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
  }, [initialSection]);

  // While scrolling: reflect the current section in the URL and the title
  useEffect(() => {
    let frame = 0;
    // A link to another page was followed: replacing the URL while Next.js
    // loads that page would cancel the navigation, so the sync stops there
    let leaving = false;
    const sectionPaths = new Set([getPathname({ locale, href: '/' }), ...SECTION_IDS.map((id) => getPathname({ locale, href: `/${id}` }))]);
    const onClick = (e: MouseEvent) => {
      // Not defaultPrevented: Next.js's Link prevents the browser navigation
      // to run its own. Links to the sections themselves are left out below
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.('a[href]');
      if (!(link instanceof HTMLAnchorElement) || (link.target && link.target !== '_self')) return;
      const url = new URL(link.href);
      if (url.origin === window.location.origin && !sectionPaths.has(url.pathname)) leaving = true;
    };
    const sync = () => {
      frame = 0;
      if (leaving) return;
      const section = currentSection();
      const path = getPathname({ locale, href: section ? `/${section}` : '/' });
      if (path === window.location.pathname) return;
      // Replace, not push: the back button leaves the site instead of
      // replaying every section the visitor scrolled through. State null:
      // Next.js then syncs its router (usePathname, language switch)
      window.history.replaceState(null, '', path + window.location.search);
      document.title = section
        ? `${t(`${SECTION_TITLE_NAMESPACE[section]}.title`)} – ${t('Metadata.name')}`
        : t('Metadata.title');
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(sync);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('click', onClick);
      cancelAnimationFrame(frame);
    };
  }, [locale, t]);
};
