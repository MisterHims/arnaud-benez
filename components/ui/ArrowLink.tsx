import type { ComponentProps } from 'react';
import { Link } from '@/i18n/navigation';
import { Icon } from '@/components/ui/Icon';
import { cn } from '@/lib/utils';

interface ArrowLinkProps {
  href: ComponentProps<typeof Link>['href'];
  children: React.ReactNode;
  className?: string;
}

/**
 * Text link followed by an arrow ("See the case study →"): uppercase 12px
 * label, the arrow moves 4px to the right on hover or keyboard focus.
 * A route of the site, localized by next-intl's Link.
 */
export const ArrowLink = ({ href, children, className }: ArrowLinkProps) => (
  <Link
    href={href}
    className={cn(
      'group/arrow inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.1em] text-white no-underline',
      'rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/50',
      className
    )}
  >
    {children}
    <Icon
      name="ArrowRightLine"
      size={16}
      className="shrink-0 transition-transform duration-300 ease-out group-hover/arrow:translate-x-1 group-focus-visible/arrow:translate-x-1 motion-reduce:transition-none"
    />
  </Link>
);
