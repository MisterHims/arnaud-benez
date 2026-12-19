import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { STUDIES } from '@/components/works/studies';
import { WorksShell } from '@/components/works/WorksShell';
import { getPathname } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { caseStudyHref, isCaseStudySlug } from '@/src/data/caseStudies';

type PageParams = { params: Promise<{ locale: string; slug: string }> };

// One page per integrated case study; any other slug is a 404
export function generateStaticParams() {
  return Object.keys(STUDIES).map((slug) => ({ slug }));
}
export const dynamicParams = false;

const resolve = (slug: string) => {
  const study = isCaseStudySlug(slug) ? STUDIES[slug] : undefined;
  if (!isCaseStudySlug(slug) || !study) notFound();
  return { slug, study };
};

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { locale: requested, slug: requestedSlug } = await params;
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;
  const { slug, study } = resolve(requestedSlug);
  const meta = study.meta(locale);
  const tMeta = await getTranslations({ locale, namespace: 'Metadata' });
  const languages = Object.fromEntries(routing.locales.map((l) => [l, getPathname({ locale: l, href: caseStudyHref(slug) })]));
  const title = `${meta.title} – ${tMeta('name')}`;
  return {
    title,
    description: meta.description,
    alternates: { canonical: languages[locale], languages: { ...languages, 'x-default': languages[routing.defaultLocale] } },
    // Replaces the layout's openGraph as a whole: full set here
    openGraph: {
      type: 'article',
      siteName: tMeta('name'),
      locale: locale === 'fr' ? 'fr_FR' : 'en_US',
      title,
      description: meta.description,
      url: languages[locale],
      images: [{ url: meta.image, alt: meta.title }],
    },
  };
}

export default async function Page({ params }: PageParams) {
  const { locale, slug: requestedSlug } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const { study } = resolve(requestedSlug);
  return (
    <WorksShell back={{ href: '/case-studies/all', label: study.meta(locale).back }} seed={requestedSlug.length * 7 + 11}>
      {study.render(locale)}
    </WorksShell>
  );
}
