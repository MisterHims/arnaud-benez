import type { CSSProperties, ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { MonoTag } from '../primitives';

// Text blocks of the case studies (typography of the Claude Design mockups).
// Server components: no interaction here (see media.tsx for the images)

/** Accent of a study (chapter pills, panel labels): one hue per project */
export interface Accent {
  /** Text color */
  text: string;
  /** Pill background */
  soft: string;
}

/** Study label above the title: "Case study" + project tag */
export const StudyKicker = ({ label, tag }: { label: string; tag: string }) => (
  <div className="flex flex-wrap items-center gap-3 mb-5">
    <span className="text-xs font-medium tracking-[0.12em] uppercase text-gray-400">{label}</span>
    <ToolTag>{tag}</ToolTag>
  </div>
);

/** Lowercase monospace tag (tools, "also made" list) */
export const ToolTag = ({ children }: { children: ReactNode }) => (
  <MonoTag className="normal-case tracking-normal text-[13px] leading-4 text-gray-400 bg-white/4">{children}</MonoTag>
);

export const StudyTitle = ({ children }: { children: ReactNode }) => (
  <h1 className="mb-6 max-w-[1000px] text-[40px] md:text-[56px] lg:text-[80px] leading-none font-black tracking-[-0.03em] text-heading text-balance">{children}</h1>
);

export const StudyLead = ({ children }: { children: ReactNode }) => (
  <p className="mb-10 max-w-[800px] text-lg md:text-xl leading-[1.6] font-extralight text-gray-300">{children}</p>
);

/** "In short / The challenge / What it shows" under the title */
export const Summary = ({ items }: { items: { label: string; text: string }[] }) => (
  <div className="mb-12 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
    {items.map((item, i) => (
      <div key={item.label} className="flex flex-col gap-1.5 pt-3.5 border-t border-divider">
        {/* The last one, the takeaway, in green */}
        <span className={cn('text-[11px] font-semibold tracking-[0.12em] uppercase', i === items.length - 1 ? 'text-[#4ade80]' : 'text-gray-400')}>{item.label}</span>
        <span className="text-base leading-normal text-body">{item.text}</span>
      </div>
    ))}
  </div>
);

export interface RoleDetail {
  title: string;
  text: string;
}

/** Facts column beside the hero visual: role (with details), period, team, tools */
export const StudyFacts = ({ role, details, items, toolsLabel, tools, followedLabel, followed }: {
  role?: { label: string; value: string };
  details?: RoleDetail[];
  items: { label: string; value: string }[];
  toolsLabel: string;
  tools: string[];
  /** A second list of tags (designs followed) */
  followedLabel?: string;
  followed?: string[];
}) => (
  <div className="flex flex-col gap-5">
    {role && <div className="flex flex-col gap-1 pt-4 border-t border-divider">
      <span className="text-[11px] uppercase tracking-[0.12em] font-medium text-gray-400">{role.label}</span>
      <span className="text-[15px] leading-normal text-white">{role.value}</span>
      {details && details.length > 0 && (
        <span className="flex flex-col gap-1.5 mt-2">
          {details.map((d) => (
            <span key={d.title} className="text-sm leading-[1.45] font-light text-body">
              <span className="font-medium text-gray-300">{d.title}</span> - {d.text}
            </span>
          ))}
        </span>
      )}
    </div>}
    {items.map((item) => (
      <div key={item.label} className="flex flex-col gap-1 pt-4 border-t border-divider">
        <span className="text-[11px] uppercase tracking-[0.12em] font-medium text-gray-400">{item.label}</span>
        <span className="text-[15px] leading-normal font-light text-body">{item.value}</span>
      </div>
    ))}
    <div className="flex flex-col gap-1 pt-4 border-t border-divider">
      <span className="text-[11px] uppercase tracking-[0.12em] font-medium text-gray-400">{toolsLabel}</span>
      <span className="flex flex-wrap gap-1.5 mt-1">{tools.map((tool) => <ToolTag key={tool}>{tool}</ToolTag>)}</span>
    </div>
    {followedLabel && followed && (
      <div className="flex flex-col gap-1 pt-4 border-t border-divider">
        <span className="text-[11px] uppercase tracking-[0.12em] font-medium text-gray-400">{followedLabel}</span>
        <span className="flex flex-wrap gap-1.5 mt-1">{followed.map((item) => <ToolTag key={item}>{item}</ToolTag>)}</span>
      </div>
    )}
  </div>
);

/** A study section (numbered "01 - Context" or a chapter), anchored */
export const StudySection = ({ id, children, className }: { id?: string; children: ReactNode; className?: string }) => (
  <section id={id} className={cn('mb-24 md:mb-[120px] scroll-mt-24', className)}>{children}</section>
);

export const SectionHeading = ({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) => (
  <div className="mb-10">
    <span className="block mb-3 text-xs uppercase tracking-[0.12em] font-medium text-gray-400">{eyebrow}</span>
    <h2 className="text-[32px] md:text-[40px] lg:text-5xl leading-[1.1] font-black tracking-[-0.025em] text-heading text-balance">{title}</h2>
    {lead && <p className="mt-4 max-w-[680px] text-base md:text-lg leading-[1.6] font-extralight text-gray-300">{lead}</p>}
  </div>
);

/** Chapter opening: accent pill "Chapter 1" + name, title, lead */
export const ChapterHeading = ({ chapter, name, title, lead, accent }: { chapter: string; name: string; title: string; lead?: string; accent: Accent }) => (
  <div className="mb-10">
    <span className="inline-flex items-center gap-2 mb-3 text-xs font-medium tracking-[0.12em] uppercase text-gray-300">
      <span className="px-2 py-[3px] rounded-full" style={{ background: accent.soft, color: accent.text }}>{chapter}</span>
      {name}
    </span>
    <h2 className="text-[32px] md:text-[40px] lg:text-5xl leading-[1.1] font-black tracking-[-0.025em] text-heading text-balance">{title}</h2>
    {lead && <p className="mt-4 max-w-[680px] text-base md:text-lg leading-[1.6] font-extralight text-gray-300">{lead}</p>}
  </div>
);

/** Small uppercase label opening a block inside a section */
export const BlockLabel = ({ children, className }: { children: ReactNode; className?: string }) => (
  <span className={cn('block text-xs uppercase tracking-[0.12em] font-medium text-gray-400', className)}>{children}</span>
);

/** Body paragraphs (18px, or 16px in panels) */
export const Prose = ({ paragraphs, size = 'lg', className }: { paragraphs: string[]; size?: 'lg' | 'md'; className?: string }) => (
  <div className={cn('flex flex-col', size === 'lg' ? 'gap-5' : 'gap-4', className)}>
    {paragraphs.map((p) => (
      <p key={p} className={cn('leading-[1.65] font-light text-body', size === 'lg' ? 'text-base md:text-lg' : 'text-base')}>{p}</p>
    ))}
  </div>
);

/** Quiet note under a block (14px) */
export const Note = ({ children, className }: { children: ReactNode; className?: string }) => (
  <p className={cn('text-sm leading-[1.65] font-light text-gray-400', className)}>{children}</p>
);

/** Card listing label / value facts (beside a text) */
export const FactsCard = ({ items }: { items: { label: string; value: string }[] }) => (
  <div className="rounded-2xl bg-card-ground border-2 border-white/5 p-7 flex flex-col gap-[18px]">
    {items.map((item) => (
      <div key={item.label} className="flex flex-col gap-1">
        <span className="text-[11px] uppercase tracking-[0.12em] font-medium text-gray-400">{item.label}</span>
        <span className="text-[15px] leading-normal text-body">{item.value}</span>
      </div>
    ))}
  </div>
);

/** Text (7) and facts card (5) side by side, stacked below lg */
export const TextWithAside = ({ children, aside, className }: { children: ReactNode; aside: ReactNode; className?: string }) => (
  <div className={cn('grid grid-cols-1 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-x-16 gap-y-8', className)}>
    <div>{children}</div>
    <div>{aside}</div>
  </div>
);

/** Small cards: title + text (career steps, principles) */
export const TileGrid = ({ items, className }: { items: { title: string; text: string }[]; className?: string }) => (
  <div className={cn('grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4', className)}>
    {items.map((item) => (
      <div key={item.title} className="flex flex-col gap-1.5 px-5 py-[18px] rounded-xl bg-white/3 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.07)]">
        <span className="text-base font-bold text-heading">{item.title}</span>
        <p className="text-sm leading-[1.65] font-light text-soft">{item.text}</p>
      </div>
    ))}
  </div>
);

/** Numbered steps on a divided grid ("01 Benchmarks…") */
export const StepGrid = ({ items, columns = 4, titleSize = 'md', className }: {
  items: { title: string; text: string }[];
  columns?: 3 | 4;
  titleSize?: 'md' | 'lg';
  className?: string;
}) => (
  <div className={cn('grid grid-cols-1 sm:grid-cols-2 gap-x-8', columns === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3', className)}>
    {items.map((item, i) => (
      <div key={item.title} className="flex flex-col gap-2 py-5 border-t border-divider">
        <span className="flex items-start gap-2.5">
          <span className="shrink-0 text-xs leading-6 tracking-[0.12em] text-gray-400">{String(i + 1).padStart(2, '0')}</span>
          <span className={cn('leading-6 font-bold text-heading', titleSize === 'lg' ? 'text-lg' : 'text-[17px]')}>{item.title}</span>
        </span>
        <p className="text-[15px] leading-[1.65] font-light text-soft">{item.text}</p>
      </div>
    ))}
  </div>
);

/** Numbered list: title + text, or text only */
export const NumberedList = ({ items, size = 'md', className }: {
  items: ({ title: string; text: string } | string)[];
  /** md: 15px texts; sm: 14px texts */
  size?: 'sm' | 'md';
  className?: string;
}) => (
  <ol className={cn('flex flex-col', typeof items[0] === 'string' ? 'gap-2.5' : 'gap-4', className)}>
    {items.map((item, i) => (
      <li key={typeof item === 'string' ? item : item.title} className="flex gap-3 items-baseline">
        <span className="shrink-0 text-xs tracking-[0.12em] text-gray-400">{String(i + 1).padStart(2, '0')}</span>
        {typeof item === 'string'
          ? <span className="text-[15px] leading-[1.55] text-body">{item}</span>
          : (
            <span className="flex flex-col gap-1">
              <span className="text-[17px] font-bold text-heading">{item.title}</span>
              <p className={cn('leading-[1.65] font-light text-soft', size === 'sm' ? 'text-sm' : 'text-[15px]')}>{item.text}</p>
            </span>
          )}
      </li>
    ))}
  </ol>
);

/** Dark panel holding a feature (text and media side by side) */
export const Panel = ({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) => (
  <div className={cn('rounded-[20px] bg-card-ground border-2 border-white/5 p-6 md:p-8', className)} style={style}>{children}</div>
);

/** Accent label of a panel ("Video template") */
export const PanelLabel = ({ children, accent }: { children: ReactNode; accent: Accent }) => (
  <span className="text-[11px] font-semibold tracking-[0.12em] uppercase" style={{ color: accent.text }}>{children}</span>
);

export const PanelTitle = ({ children }: { children: ReactNode }) => (
  <h3 className="text-2xl md:text-[28px] leading-[1.2] font-extrabold text-heading text-balance">{children}</h3>
);

/** Figure caption (12px uppercase) */
export const Caption = ({ children, className }: { children: ReactNode; className?: string }) => (
  <figcaption className={cn('text-xs tracking-[0.08em] uppercase text-gray-400', className)}>{children}</figcaption>
);

/** Steps in a loop, joined by arrows (wraps on small screens) */
export const LoopFlow = ({ items, againLabel }: { items: { title: string; text: string }[]; againLabel: string }) => (
  <div className="flex flex-col md:flex-row md:items-center gap-2.5">
    {items.map((item, i) => (
      <div key={item.title} className="contents">
        <div className="flex-1 flex flex-col gap-1 px-[18px] py-4 rounded-xl bg-white/3 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.07)]">
          <span className="text-[11px] tracking-[0.12em] text-gray-400">{String(i + 1).padStart(2, '0')}</span>
          <span className="text-base font-bold text-heading">{item.title}</span>
          <span className="text-[13px] leading-[1.45] text-gray-400">{item.text}</span>
        </div>
        <span aria-hidden={i < items.length - 1 ? true : undefined} title={i === items.length - 1 ? againLabel : undefined} className="self-center text-gray-500 rotate-90 md:rotate-0">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {i === items.length - 1 ? <path d="M3 12a9 9 0 1 0 3-6.7M3 4v5h5" /> : <path d="M5 12h14M13 6l6 6-6 6" />}
          </svg>
        </span>
      </div>
    ))}
  </div>
);

/** "And alongside": label and a list of tags */
export const AlsoList = ({ label, items }: { label: string; items: string[] }) => (
  <div className="mt-12 pt-5 border-t border-divider grid grid-cols-1 md:grid-cols-[200px_1fr] gap-3 md:gap-6 items-start">
    <span className="text-[13px] font-medium text-gray-300">{label}</span>
    <span className="flex flex-wrap gap-1.5">{items.map((item) => <ToolTag key={item}>{item}</ToolTag>)}</span>
  </div>
);

/** Numbered cards on a soft gradient (early steps, working method) */
export const NumberedCards = ({ items, columns = 3, className }: { items: { title: string; text: string }[]; columns?: 3 | 5; className?: string }) => (
  <div className={cn('grid grid-cols-1 sm:grid-cols-2 gap-3.5 md:gap-4', columns === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-5', className)}>
    {items.map((item, i) => (
      <div key={item.title} className={cn('ab-card flex flex-col gap-2.5 rounded-[14px] bg-linear-135 from-[#101215] to-card-ground shadow-[inset_0_0_0_1px_rgba(255,255,255,0.07)]', columns === 3 ? 'p-6' : 'p-[22px]')}>
        <span className="text-xs tracking-[0.12em] text-gray-400">{String(i + 1).padStart(2, '0')}</span>
        <span className={cn('font-bold text-heading', columns === 3 ? 'text-lg' : 'text-[17px]')}>{item.title}</span>
        <p className={cn('leading-[1.65] font-light text-soft', columns === 3 ? 'text-[15px]' : 'text-sm')}>{item.text}</p>
      </div>
    ))}
  </div>
);

/** List with em dashes ("How it works", "My part") */
export const DashList = ({ items, tone = 'body', size = 'md', className }: { items: string[]; tone?: 'body' | 'soft'; size?: 'sm' | 'md'; className?: string }) => (
  <ul className={cn('flex flex-col gap-2', className)}>
    {items.map((item) => (
      <li key={item} className={cn('flex gap-2.5 leading-[1.55] font-light', size === 'sm' ? 'text-sm' : 'text-[15px]', tone === 'body' ? 'text-body' : 'text-soft')}>
        <span aria-hidden="true" className="text-gray-500">—</span>
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

/** Title + text points on a divided grid (no number) */
export const PointGrid = ({ items, className }: { items: { title: string; text: string }[]; className?: string }) => (
  <div className={cn('grid grid-cols-1 md:grid-cols-3 gap-x-10', className)}>
    {items.map((item) => (
      <div key={item.title} className="flex flex-col gap-1.5 py-5 border-t border-divider">
        <span className="text-base font-bold text-heading">{item.title}</span>
        <p className="text-sm leading-[1.65] font-light text-soft">{item.text}</p>
      </div>
    ))}
  </div>
);

/** Rows of a label (and a note) with its tags (the team's tools) */
export const TagRows = ({ rows }: { rows: { label: string; note?: string; items: string[] }[] }) => (
  <div>
    {rows.map((row) => (
      <div key={row.label} className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-2 md:gap-4 items-start py-3 border-t border-divider">
        <span className="flex flex-col gap-0.5 pt-[3px]">
          <span className="text-sm font-medium text-gray-300">{row.label}</span>
          {row.note && <span className="text-xs text-gray-500">{row.note}</span>}
        </span>
        <span className="flex flex-wrap gap-1.5">{row.items.map((item) => <ToolTag key={item}>{item}</ToolTag>)}</span>
      </div>
    ))}
  </div>
);
