'use client';

import SectionShell from "../layouts/SectionShell";
import { TrustedBy } from "./works/TrustedBy";
import { WorkCard, type WorkCardTexts } from "./works/WorkCard";
import { WORK_CARDS } from "@/src/data/works";
import { useTranslations } from "next-intl";

export const Works = () => {
  const t = useTranslations('Works');
  return (
    // @container: the card grid follows the width of the section (full width)
    <div className="@container w-full min-h-full grid grid-cols-1">
      {/* No bottom padding: the logo band right below sets the gap */}
      <SectionShell
        variant="contained"
        className="pb-0!"
      >

        {/* HEADER */}
        <div className="text-center mb-8">
          <h2 className='type-display text-heading mb-4'>
            {t('title')}
          </h2>

          <p className="type-heading-lg text-tertiary">
            {t('subtitle')}
          </p>
        </div>

        {/* Tiles: equal columns, 8px gaps, 200px rows; 6 columns from a
            1400px section, 4 from 1024px, 2 from 640px, 1 below. The layout
            ends flush at every count (no holes, no dense packing; spans and
            the 6-column order in WorkCard), so rounding the container rounds
            exactly the grid's outer corners */}
        <div className="grid grid-cols-1 @min-[640px]:grid-cols-2 @min-[1024px]:grid-cols-4 @min-[1400px]:grid-cols-6 auto-rows-[200px] gap-2 w-full rounded-2xl overflow-hidden">
          {WORK_CARDS.map((card) => (
            <WorkCard key={card.id} card={card} texts={t.raw(`cards.${card.id}` as never) as WorkCardTexts} />
          ))}
        </div>

      </SectionShell>
      {/* 2. Infinite Scroll Section (Isolated component) */}
      <SectionShell variant="full">
        <TrustedBy />
      </SectionShell>
    </div>
  );
};