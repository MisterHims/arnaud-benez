import { getTranslations } from 'next-intl/server';
import { CustomButton } from '@/components/CustomButton';
import { Icon } from '@/components/ui/Icon';
import { Link } from '@/i18n/navigation';

/** "Got a project in mind?" closing panel: contact (home section) and resume */
export const ContactCta = async () => {
  const t = await getTranslations('CaseStudy');
  return (
    <div className="mb-24 p-8 md:p-12 lg:p-16 rounded-3xl bg-linear-135 from-[#101215] to-card-ground shadow-[inset_0_0_0_1px_rgba(255,255,255,0.07)] flex flex-col lg:flex-row lg:items-center justify-between gap-8 lg:gap-12">
      <div>
        <h2 className="mb-3 text-[36px] md:text-5xl leading-[1.1] font-black tracking-[-0.025em] text-heading">{t('ctaTitle')}</h2>
        <p className="max-w-[520px] text-base md:text-lg leading-[1.625] font-extralight text-gray-300">{t('ctaText')}</p>
      </div>
      <div className="flex flex-wrap gap-3">
        {/* Same look as the site's primary button, as a real link */}
        <Link
          href="/contact"
          className="relative isolate inline-flex items-center justify-center gap-3 h-11 px-6 rounded-full text-[13px] uppercase font-medium tracking-[0.1em] leading-none whitespace-nowrap bg-gray-300 text-black hover:bg-[oklch(97%_0.012_257)] focus-visible:bg-[oklch(97%_0.012_257)] hover:shadow-[0_0_20px_oklch(82%_0.09_257/0.3)] focus-visible:shadow-[0_0_20px_oklch(82%_0.09_257/0.3)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60 transition-[background-color,box-shadow] duration-300 [&_svg]:translate-y-px"
        >
          <Icon name="Chat" size={18} />
          <span className="relative top-px">{t('ctaContact')}</span>
        </Link>
        <CustomButton variant="secondary" size="lg">
          <Icon name="Resume" size={18} />
          {t('ctaCv')}
        </CustomButton>
      </div>
    </div>
  );
};
