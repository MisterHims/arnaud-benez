// src/data/works.ts
// The cards of the Works section, in display order. Language-independent data
// only: titles, subtitles and tags live in messages/{fr,en}.json under
// Works.cards.<id>

import type { LogoName } from '@/components/ui/Logo';
import type { CaseStudySlug } from '@/src/data/caseStudies';

/**
 * Tiles of a 200px-row grid. large: the two case study cards (2 columns x
 * 2 rows), medium: the two Voyages E.Leclerc topics (2 x 1), small: logo
 * cards (1 x 1), all: "All my work" (black and white, 1 x 1)
 */
export type WorkCardSize = 'large' | 'medium' | 'small' | 'all';

export interface WorkCardData {
  /** Key of the translated texts (Works.cards.<id>) */
  id: string;
  size: WorkCardSize;
  image: string;
  /** CSS object-position of the image (center by default) */
  imagePosition?: string;
  /** Logo pill: top left on a large card, centered on a small one (a small
   *  card without a logo shows its title in the pill) */
  logo?: LogoName;
  /**
   * Page the card leads to: a case study (optionally at one of its chapters)
   * or the full portfolio. The card is a link only once that page is
   * published (src/data/caseStudies.ts)
   */
  to?: CaseStudySlug | 'all';
  /** Chapter of the page (anchor id, without #) */
  hash?: string;
}

export const WORK_CARDS = [
  { id: 'questix', size: 'large', image: '/assets/works/questix-app.jpg', imagePosition: 'left top', to: 'questix' },
  { id: 'leclercSite', size: 'large', image: '/assets/works/voyages-leclerc-site.jpg', logo: 'Leclerc', to: 'voyages-leclerc', hash: 'site' },
  { id: 'leclercCharter', size: 'medium', image: '/assets/works/leclerc-charte.jpg', to: 'voyages-leclerc', hash: 'charte' },
  { id: 'leclercTools', size: 'medium', image: '/assets/works/leclerc-outils.jpg', to: 'voyages-leclerc', hash: 'outils' },
  { id: 'heroui', size: 'small', image: '/assets/works/heroui-docs.jpg', logo: 'HeroUI', to: 'heroui' },
  { id: 'delaveine', size: 'small', image: '/assets/works/delaveine-site.jpg', to: 'delaveine' },
  { id: 'identity', size: 'small', image: '/assets/works/identite.jpg', to: 'identity' },
  { id: 'all', size: 'all', image: '/assets/works/toutes-realisations.jpg', to: 'all' },
] as const satisfies readonly WorkCardData[];

export type WorkCardId = (typeof WORK_CARDS)[number]['id'];
