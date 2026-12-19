// Line icons of the Works pages (24px grid, 1.5 stroke, as in the mockups)

const base = {
  'aria-hidden': true,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  className: 'shrink-0',
};

/** → (links, buttons); points left for "back" */
export const ArrowIcon = ({ size = 16, back = false }: { size?: number; back?: boolean }) => (
  // Drawn pointing left rather than rotated: a rotation would flip the
  // direction of the hover nudge (translateX) as well
  <svg {...base} width={size} height={size}>
    <path d={back ? 'M19 12H5M11 6l-6 6 6 6' : 'M5 12h14M13 6l6 6-6 6'} />
  </svg>
);

export const ChevronIcon = ({ direction, size = 20 }: { direction: 'left' | 'right'; size?: number }) => (
  <svg {...base} width={size} height={size}>
    <path d={direction === 'left' ? 'm15 18-6-6 6-6' : 'm9 18 6-6-6-6'} />
  </svg>
);

export const CloseIcon = ({ size = 20 }: { size?: number }) => (
  <svg {...base} width={size} height={size}>
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);

/** Magnifier with a plus ("Enlarge") */
export const ZoomIcon = ({ size = 14 }: { size?: number }) => (
  <svg {...base} width={size} height={size}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5M11 8v6M8 11h6" />
  </svg>
);

export const PauseIcon = ({ size = 16 }: { size?: number }) => (
  <svg {...base} width={size} height={size}>
    <path d="M9 5v14M15 5v14" />
  </svg>
);

export const PlayIcon = ({ size = 16 }: { size?: number }) => (
  <svg {...base} width={size} height={size}>
    <path d="M7 5v14l11-7z" />
  </svg>
);
