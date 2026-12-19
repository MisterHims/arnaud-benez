// Shape of the "All my work" page, the same in every language (the English
// file must have exactly the French one's blocks)

import type { DeckSlide } from '@/components/works/Deck';
import type { MosaicItem } from '@/components/works/Mosaic';
import type { MetaItem } from '@/components/works/primitives';
import type { LogoName } from '@/components/ui/Logo';
import type { CaseStudySlug } from '@/src/data/caseStudies';

/** Link to a case study page, optionally to one of its chapters */
export interface StudyLink {
  slug: CaseStudySlug;
  hash?: string;
}

/** Content not ready yet (placeholder visual, figure to confirm): not shown */
type Draft = { draft?: boolean };

export interface StudyCard extends Draft {
  link: StudyLink;
  tag: string;
  period: string;
  title: string;
  text: string;
  role: string;
  /** One image, or two side by side with a label each (before / after) */
  images: { src: string; alt: string; pos?: string; label?: string; bg?: string }[];
  /** Image band height on desktop */
  imageHeight: 'tall' | 'short';
}

export interface ClientGroup {
  logo?: { name: LogoName; label: string; height: number };
  name: string;
  text: string;
  meta: MetaItem[];
  caseStudiesLabel?: string;
  studies: (Draft & { link: StudyLink; title: string; subtitle: string })[];
  alsoMade?: (MosaicItem & Draft)[];
  /** Height of the "also made" tiles (px) */
  tileHeight?: number;
}

export interface PersonalCard extends Draft {
  tag: string;
  period: string;
  title: string;
  text: string;
  role: string;
  image: string;
  bg?: string;
  /** Case study link, or none (a plain card) */
  link?: StudyLink;
  linkLabel?: string;
}

export interface AllWorksContent {
  meta: { title: string; description: string };
  title: string;
  intro: string;
  toc: { label: string; target: 'etudes-de-cas' | 'clients' | 'personnels' | 'ecole' }[];
  caseStudies: {
    eyebrow: string;
    title: string;
    intro: string;
    featured: {
      link: StudyLink;
      tag: string;
      badge: string;
      title: string;
      text: string;
      meta: (MetaItem & Draft)[];
      chips: string[];
      slides: DeckSlide[];
    };
    /** Two rows of two cards */
    rows: [StudyCard, StudyCard][];
  };
  clients: {
    eyebrow: string;
    title: string;
    intro: string;
    alsoMadeLabel: string;
    groups: ClientGroup[];
  };
  personal: {
    eyebrow: string;
    title: string;
    intro: string;
    cards: PersonalCard[];
  };
  school: {
    eyebrow: string;
    title: string;
    intro: string;
    items: (MosaicItem & Draft)[];
  };
}
