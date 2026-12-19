import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { ArrowIcon } from './icons';

// Small building blocks shared by the Works pages (typography and labels of
// the Claude Design mockups, mapped to the site's color tokens)

/** Small uppercase label ("01 - Context", "Role", "Also made") */
export const Eyebrow = ({ children, className, as: Tag = 'span' }: { children: ReactNode; className?: string; as?: 'span' | 'p' | 'h3' | 'h4' }) => (
  <Tag className={cn('block text-xs uppercase tracking-[0.12em] font-medium text-gray-400', className)}>{children}</Tag>
);

/** Monospace tag ("Questix - SaaS product") */
export const MonoTag = ({ children, className }: { children: ReactNode; className?: string }) => (
  <span className={cn('inline-block w-fit font-mono text-xs uppercase tracking-[0.05em] text-gray-300 bg-white/6 px-2 py-1 rounded', className)}>{children}</span>
);

/** Rounded skill chip, as on the home cards */
export const Chip = ({ children }: { children: ReactNode }) => (
  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full border border-chip-border bg-white/5 text-xs leading-4 font-light text-tertiary">{children}</span>
);

export const ChipList = ({ items, className }: { items: string[]; className?: string }) => (
  <div className={cn('flex flex-wrap gap-2', className)}>
    {items.map((item) => <Chip key={item}>{item}</Chip>)}
  </div>
);

/** Label / value line, divided from the previous one */
export const MetaRow = ({ label, children, size = 'sm' }: { label: string; children: ReactNode; size?: 'sm' | 'md' }) => (
  <div className={cn('flex flex-col border-t border-divider', size === 'sm' ? 'gap-0.5 py-2.5' : 'gap-1 py-3.5')}>
    <span className="text-[11px] uppercase tracking-[0.12em] font-medium text-gray-400">{label}</span>
    <span className={cn('font-light text-body', size === 'sm' ? 'text-sm' : 'text-[15px]')}>{children}</span>
  </div>
);

export interface MetaItem {
  label: string;
  value: string;
}

export const MetaList = ({ items, size, className }: { items: MetaItem[]; size?: 'sm' | 'md'; className?: string }) => (
  <div className={className}>
    {items.map((item) => <MetaRow key={item.label} label={item.label} size={size}>{item.value}</MetaRow>)}
  </div>
);

/** Section opening: eyebrow, big title, intro */
export const SectionHeader = ({ id, eyebrow, title, intro, className }: { id?: string; eyebrow: string; title: string; intro?: string; className?: string }) => (
  <header id={id} className={cn('mb-10 scroll-mt-24', className)}>
    <Eyebrow>{eyebrow}</Eyebrow>
    <h2 className="mt-3 text-[40px] md:text-5xl lg:text-[56px] leading-[1.05] font-black tracking-[-0.025em] text-heading text-balance">{title}</h2>
    {intro && <p className="mt-4 max-w-[640px] text-base md:text-[17px] leading-[1.6] font-extralight text-gray-300">{intro}</p>}
  </header>
);

/** Soft light rising from the bottom of a card */
export const CardGlow = () => (
  <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-white/4 to-transparent pointer-events-none" />
);

/** "Read the case study →": an arrow label (inside a link card, or a link itself) */
export const ArrowLabel = ({ children, className }: { children: ReactNode; className?: string }) => (
  <span className={cn('ab-arrow inline-flex items-center gap-2 text-[13px] font-medium uppercase tracking-[0.1em] text-white', className)}>
    <span className="relative top-px">{children}</span>
    <ArrowIcon />
  </span>
);
