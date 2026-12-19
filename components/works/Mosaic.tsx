'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';
import { ZoomIcon } from './icons';
import { useLightbox, type LightboxSlide } from './Lightbox';

export interface MosaicItem {
  src: string;
  title: string;
  caption: string;
  /** Framing in the tile (center by default) */
  pos?: string;
  /** Background seen around the image in the lightbox, and behind it here */
  bg?: string;
}

/**
 * "Also made" tiles: image, title and caption; hovering lifts the tile and
 * shows an "Enlarge" pill, clicking opens the lightbox on the group (the
 * tiles of the same mosaic, in order).
 */
export const Mosaic = ({ items, className, tileClassName = 'h-[170px]' }: { items: MosaicItem[]; className?: string; tileClassName?: string }) => {
  const t = useTranslations('CaseStudy');
  const lightbox = useLightbox();
  const slides: LightboxSlide[] = items.map((item) => ({ src: item.src, label: item.title, bg: item.bg }));

  return (
    <div className={cn('grid gap-5', className)}>
      {items.map((item, i) => (
        <figure key={item.src} className="ab-mos m-0 flex flex-col gap-2.5">
          <div className="ab-mos-v relative rounded-[10px]">
            <div className={cn('ab-zoom relative overflow-hidden rounded-[10px]', tileClassName)} style={{ background: item.bg ?? '#0b0d10' }}>
              <Image
                src={item.src}
                alt=""
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover"
                style={{ objectPosition: item.pos ?? 'center' }}
              />
            </div>
            <span aria-hidden="true" className="ab-mos-zoom absolute right-2.5 bottom-2.5 z-1 flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[11px] font-semibold tracking-[0.06em] uppercase text-white bg-black/70 backdrop-blur-sm">
              <ZoomIcon />
              {t('enlargeShort')}
            </span>
            <button
              type="button"
              onClick={() => lightbox.open(slides, i)}
              aria-label={t('enlargeItem', { label: item.title })}
              className="ab-zoomin absolute inset-0 z-2 rounded-xl cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
            />
          </div>
          <figcaption className="flex flex-col gap-0.5">
            <span className="text-sm font-semibold text-heading">{item.title}</span>
            <span className="text-[13px] font-light text-gray-400">{item.caption}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
};
