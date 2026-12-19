import type { ReactNode } from 'react';
import { getTranslations } from 'next-intl/server';
import { SiteNav } from '@/components/layouts/SiteNav';
import { Footer } from '@/components/sections/Footer';
import { BackToTop } from '@/components/ui/BackToTop';
import { NightSky } from '@/components/ui/NightSky';
import { Link } from '@/i18n/navigation';
import { ArrowIcon } from './icons';
import { LightboxProvider } from './Lightbox';

/** Content width of the Works pages: the mockups' 1152px, with the site's side gutters */
export const WORKS_CONTAINER = 'mx-auto w-[calc(100%-2rem)] md:w-[calc(100%-5rem)] xl:w-[calc(100%-8rem)] max-w-[1152px]';

interface WorksShellProps {
  /** "Back" link at the top: to the home Works section, or the full portfolio */
  back: { href: '/works' | '/case-studies/all'; label: string };
  /** Star field seed: a different sky per page */
  seed: number;
  children: ReactNode;
}

/**
 * Shared layout of the Works pages: the site navigation (Works underlined),
 * a night sky, the "back" link, the page content (with a lightbox), the
 * footer and the back-to-top button.
 */
export const WorksShell = async ({ back, seed, children }: WorksShellProps) => {
  const t = await getTranslations('Nav');
  return (
    <>
      <a href="#works-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-60 focus:px-4 focus:py-2 focus:rounded-full focus:bg-white focus:text-black focus:text-xs focus:font-medium focus:uppercase focus:tracking-[0.2em] focus:outline-2 focus:outline-offset-2 focus:outline-white">
        {t('skip')}
      </a>
      <SiteNav page="works" />
      <LightboxProvider>
        <main className="relative isolate overflow-hidden">
          <NightSky seed={seed} count={48} />
          <div className={`${WORKS_CONTAINER} relative z-10 pt-20 md:pt-24`}>
            <Link
              href={back.href}
              className="ab-arrow-back inline-flex items-center gap-2 mb-8 -ml-1 px-1 py-1 rounded-full text-xs uppercase tracking-[0.2em] text-gray-400 focus-visible:outline-2 focus-visible:outline-white/50"
            >
              <ArrowIcon back />
              <span className="relative top-px">{back.label}</span>
            </Link>
            <div id="works-content" className="scroll-mt-24">
              {children}
            </div>
          </div>
        </main>
      </LightboxProvider>
      <Footer />
      <BackToTop afterId="works-content" />
    </>
  );
};
