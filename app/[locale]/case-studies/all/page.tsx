import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { AllWorksPage } from '@/components/works/AllWorksPage';
import { WorksShell } from '@/components/works/WorksShell';
import { getPathname } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { getAllWorksContent } from '@/src/content/works';
import { MEDIA } from '@/src/content/works/media';

type PageParams = { params: Promise<{ locale: string }> };

const HREF = '/case-studies/all';

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { locale: requested } = await params;
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;
  const content = getAllWorksContent(locale);
  const tMeta = await getTranslations({ locale, namespace: 'Metadata' });
  const languages = Object.fromEntries(routing.locales.map((l) => [l, getPathname({ locale: l, href: HREF })]));
  const title = `${content.meta.title} – ${tMeta('name')}`;
  return {
    title,
    description: content.meta.description,
    alternates: { canonical: languages[locale], languages: { ...languages, 'x-default': languages[routing.defaultLocale] } },
    // Replaces the layout's openGraph as a whole: full set here
    openGraph: {
      type: 'website',
      siteName: tMeta('name'),
      locale: locale === 'fr' ? 'fr_FR' : 'en_US',
      title,
      description: content.meta.description,
      url: languages[locale],
      images: [{ url: MEDIA.questix.app, alt: content.caseStudies.featured.title }],
    },
  };
}

export default async function Page({ params }: PageParams) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations('CaseStudy');
  return (
    <WorksShell back={{ href: '/works', label: t('backToPortfolio') }} seed={23}>
      <AllWorksPage content={getAllWorksContent(locale)} />
    </WorksShell>
  );
}
