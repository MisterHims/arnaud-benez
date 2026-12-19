import { useId, type CSSProperties, type ReactNode } from 'react';

/**
 * Service card illustrations (Claude Design mockup "Ce que je fais"), drawn
 * as line art on the card's ground (#040506: some shapes use it to hide what
 * passes behind them). Decorative only.
 *
 * Hover animation: the card carries the `ab-svc` class, the moving parts an
 * `ab-ill-*` class; the transitions live in styles/service-illustrations.css.
 * Each gradient id comes from useId: unique even with several cards on the page.
 */

// next/font renames Inter: its variable first, the mockup's stack after
const TEXT_FONT: CSSProperties = { fontFamily: 'var(--font-inter), Inter, system-ui, sans-serif' };

// 300 x 100, cropped from the top (slice): fills the card's 100px band
const IllustrationSvg = ({ children }: { children: ReactNode }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 300 100"
    preserveAspectRatio="xMidYMin slice"
    className="block w-full h-full overflow-hidden"
    fill="none"
    strokeWidth="1.5"
  >
    {children}
  </svg>
);

export const UiUxIllustration = () => {
  const glowId = useId();
  return (
    <IllustrationSvg>
      <defs><radialGradient id={glowId} cx="50%" cy="0%" r="70%"><stop offset="0" stopColor="rgb(59, 130, 246)" stopOpacity="0.16"/><stop offset="1" stopColor="rgb(59, 130, 246)" stopOpacity="0"/></radialGradient></defs><g transform="translate(0 10)"><rect x="20" y="8" width="260" height="120" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.30)"/><line x1="20" y1="24" x2="280" y2="24" stroke="rgba(255,255,255,0.14)"/><circle cx="32" cy="16" r="2.5" fill="none" stroke="rgba(255,255,255,0.30)"/><circle cx="42" cy="16" r="2.5" fill="none" stroke="rgba(255,255,255,0.30)"/><circle cx="52" cy="16" r="2.5" fill="none" stroke="rgba(255,255,255,0.30)"/>
      <circle cx="52" cy="48" r="12" fill="none" stroke="rgba(255,255,255,0.30)"/>
      <path d="M52 41 L58.5 53 H45.5 Z" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.30)"/>
      <line x1="36" y1="72" x2="74" y2="72" stroke="rgba(255,255,255,0.30)" strokeWidth="3" strokeLinecap="round"/>
      <line x1="36" y1="82" x2="64" y2="82" stroke="rgba(255,255,255,0.14)" strokeWidth="3" strokeLinecap="round"/>
      <line x1="36" y1="92" x2="68" y2="92" stroke="rgba(255,255,255,0.14)" strokeWidth="3" strokeLinecap="round"/>
      <line x1="98" y1="40" x2="196" y2="40" stroke="rgba(255,255,255,0.14)" strokeWidth="3" strokeLinecap="round"/>
      <rect className="ab-ill-hl" x="218" y="33" width="48" height="14" rx="7" fill="rgb(59, 130, 246)" fillOpacity="0" stroke="rgba(59, 130, 246, 0.75)"/>
      <rect x="98" y="56" width="78" height="56" rx="5" fill="none" stroke="rgba(255,255,255,0.30)"/>
      <rect x="188" y="56" width="78" height="56" rx="5" fill="none" stroke="rgba(255,255,255,0.30)"/>
      <line x1="108" y1="70" x2="150" y2="70" stroke="rgba(255,255,255,0.14)" strokeWidth="3" strokeLinecap="round"/>
      <line x1="198" y1="70" x2="236" y2="70" stroke="rgba(255,255,255,0.14)" strokeWidth="3" strokeLinecap="round"/>
      <g className="ab-ill-click"><path d="M196 62 L196 80 L200.5 75.5 L204 83 L207.5 81.5 L204 74 L210 74 Z" fill="#040506" stroke="rgba(255,255,255,0.55)" strokeLinejoin="round"/></g></g>
    </IllustrationSvg>
  );
};

export const EcommerceIllustration = () => {
  const glowId = useId();
  return (
    <IllustrationSvg>
      <defs><radialGradient id={glowId} cx="50%" cy="0%" r="70%"><stop offset="0" stopColor="rgb(6, 182, 212)" stopOpacity="0.16"/><stop offset="1" stopColor="rgb(6, 182, 212)" stopOpacity="0"/></radialGradient></defs><polyline points="0,22 34,22 44,32" fill="none" stroke="rgba(255,255,255,0.14)"/><circle cx="46" cy="34" r="2.5" fill="none" stroke="rgba(255,255,255,0.30)"/>
      <polyline points="300,16 268,16 260,24" fill="none" stroke="rgba(255,255,255,0.14)"/><circle cx="258" cy="26" r="2.5" fill="none" stroke="rgba(255,255,255,0.30)"/>
      <rect x="18" y="44" width="82" height="70" rx="6" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.30)"/><line x1="18" y1="60" x2="100" y2="60" stroke="rgba(255,255,255,0.14)"/><circle cx="30" cy="52" r="2.5" fill="none" stroke="rgba(255,255,255,0.30)"/><circle cx="40" cy="52" r="2.5" fill="none" stroke="rgba(255,255,255,0.30)"/><circle cx="50" cy="52" r="2.5" fill="none" stroke="rgba(255,255,255,0.30)"/>
      <rect x="28" y="70" width="28" height="22" rx="3" fill="none" stroke="rgba(255,255,255,0.14)"/>
      <rect x="62" y="70" width="28" height="22" rx="3" fill="none" stroke="rgba(255,255,255,0.14)"/>
      <g className="ab-ill-lift"><path d="M132 44 V34 a18 18 0 0 1 36 0 V44" fill="none" stroke="rgba(255,255,255,0.30)" strokeWidth="2" strokeLinecap="round"/>
      <path d="M114 44 H186 L193 112 H107 Z" fill="#040506" stroke="rgba(255,255,255,0.30)" strokeLinejoin="round"/>
      <circle cx="132" cy="56" r="2.5" fill="rgba(255,255,255,0.30)"/><circle cx="168" cy="56" r="2.5" fill="rgba(255,255,255,0.30)"/></g>
      <g transform="rotate(-28 248 72)"><path d="M218 56 H266 a4 4 0 0 1 4 4 V84 a4 4 0 0 1 -4 4 H218 L206 72 Z" fill="rgba(255,255,255,0.04)" stroke="rgba(6, 182, 212, 0.75)" strokeLinejoin="round"/>
      <circle cx="216" cy="72" r="3" fill="none" stroke="rgba(255,255,255,0.30)"/>
      <text x="244" y="79" textAnchor="middle" style={TEXT_FONT} fontSize="20" fontWeight="600" fill="rgba(6, 182, 212, 0.75)">€</text></g>
    </IllustrationSvg>
  );
};

export const MediaIllustration = () => {
  const glowId = useId();
  return (
    <IllustrationSvg>
      <defs><radialGradient id={glowId} cx="50%" cy="0%" r="70%"><stop offset="0" stopColor="rgb(139, 92, 246)" stopOpacity="0.16"/><stop offset="1" stopColor="rgb(139, 92, 246)" stopOpacity="0"/></radialGradient></defs><g transform="translate(0 6)"><rect x="20" y="30" width="60" height="48" rx="5" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.30)"/>
      <polyline points="24,74 42,54 54,66 62,58 76,74" fill="none" stroke="rgba(255,255,255,0.30)" strokeLinejoin="round"/><circle cx="66" cy="44" r="5" fill="none" stroke="rgba(255,255,255,0.14)"/>
      <rect x="34" y="88" width="44" height="28" rx="4" fill="none" stroke="rgba(255,255,255,0.14)"/><polyline points="34,90 56,104 78,90" fill="none" stroke="rgba(255,255,255,0.14)"/>
      <rect x="98" y="12" width="150" height="100" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.30)"/>
      <g className="ab-ill-pulse"><circle cx="173" cy="54" r="20" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.14)"/>
      <path d="M166 44 L166 64 L183 54 Z" fill="rgba(139, 92, 246, 0.15)" stroke="rgba(139, 92, 246, 0.75)" strokeLinejoin="round"/></g>
      <line x1="112" y1="94" x2="234" y2="94" stroke="rgba(255,255,255,0.14)" strokeWidth="3" strokeLinecap="round"/>
      <line x1="112" y1="94" x2="158" y2="94" stroke="rgba(255,255,255,0.30)" strokeWidth="3" strokeLinecap="round"/><circle cx="158" cy="94" r="4" fill="#040506" stroke="rgba(255,255,255,0.30)"/>
      <g className="ab-ill-wave"><line x1="262" y1="54" x2="262" y2="66" stroke="rgba(255,255,255,0.14)" strokeWidth="2.5" strokeLinecap="round"/><line x1="268" y1="46" x2="268" y2="74" stroke="rgba(255,255,255,0.30)" strokeWidth="2.5" strokeLinecap="round"/><line x1="274" y1="38" x2="274" y2="82" stroke="rgba(255,255,255,0.14)" strokeWidth="2.5" strokeLinecap="round"/><line x1="280" y1="48" x2="280" y2="72" stroke="rgba(255,255,255,0.30)" strokeWidth="2.5" strokeLinecap="round"/><line x1="286" y1="42" x2="286" y2="78" stroke="rgba(255,255,255,0.14)" strokeWidth="2.5" strokeLinecap="round"/><line x1="292" y1="52" x2="292" y2="68" stroke="rgba(255,255,255,0.30)" strokeWidth="2.5" strokeLinecap="round"/></g></g>
    </IllustrationSvg>
  );
};

export const FrontEndIllustration = () => {
  const glowId = useId();
  return (
    <IllustrationSvg>
      <defs><radialGradient id={glowId} cx="50%" cy="0%" r="70%"><stop offset="0" stopColor="rgb(245, 158, 11)" stopOpacity="0.16"/><stop offset="1" stopColor="rgb(245, 158, 11)" stopOpacity="0"/></radialGradient></defs><g transform="translate(0 8)"><rect x="22" y="10" width="176" height="110" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.30)"/><line x1="22" y1="26" x2="198" y2="26" stroke="rgba(255,255,255,0.14)"/><circle cx="34" cy="18" r="2.5" fill="none" stroke="rgba(255,255,255,0.30)"/><circle cx="44" cy="18" r="2.5" fill="none" stroke="rgba(255,255,255,0.30)"/><circle cx="54" cy="18" r="2.5" fill="none" stroke="rgba(255,255,255,0.30)"/>
      <polyline points="66,50 52,64 66,78" fill="none" stroke="rgba(255,255,255,0.30)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      <line x1="98" y1="46" x2="84" y2="82" stroke="rgba(255,255,255,0.14)" strokeWidth="2.5" strokeLinecap="round"/>
      <polyline points="116,50 130,64 116,78" fill="none" stroke="rgba(255,255,255,0.30)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      <line x1="146" y1="52" x2="178" y2="52" stroke="rgba(255,255,255,0.14)" strokeWidth="3" strokeLinecap="round"/>
      <line x1="146" y1="64" x2="170" y2="64" stroke="rgba(255,255,255,0.14)" strokeWidth="3" strokeLinecap="round"/>
      <line x1="146" y1="76" x2="176" y2="76" stroke="rgba(255,255,255,0.14)" strokeWidth="3" strokeLinecap="round"/>
      <g className="ab-ill-spin"><path d="M263.7,56.4 L271.4,58.0 L271.4,70.0 L263.7,71.6 L263.5,72.2 L268.4,78.3 L260.7,87.5 L253.8,83.8 L253.2,84.1 L253.0,91.9 L241.2,94.0 L238.3,86.7 L237.7,86.6 L232.5,92.5 L222.1,86.5 L224.6,79.0 L224.2,78.5 L216.4,79.7 L212.3,68.4 L219.0,64.3 L219.0,63.7 L212.3,59.6 L216.4,48.3 L224.2,49.5 L224.6,49.0 L222.1,41.5 L232.5,35.5 L237.7,41.4 L238.3,41.3 L241.2,34.0 L253.0,36.1 L253.2,43.9 L253.8,44.2 L260.7,40.5 L268.4,49.7 L263.5,55.8 Z" fill="#040506" stroke="rgba(255,255,255,0.30)" strokeLinejoin="round"/>
      <circle cx="242" cy="64" r="9.5" fill="none" stroke="rgba(245, 158, 11, 0.75)"/></g></g>
    </IllustrationSvg>
  );
};

export const ArtDirectionIllustration = () => {
  const glowId = useId();
  return (
    <IllustrationSvg>
      <defs><radialGradient id={glowId} cx="50%" cy="0%" r="70%"><stop offset="0" stopColor="rgb(236, 72, 153)" stopOpacity="0.16"/><stop offset="1" stopColor="rgb(236, 72, 153)" stopOpacity="0"/></radialGradient></defs><circle cx="96" cy="18" r="1.2" fill="rgba(255,255,255,0.30)"/><circle cx="118" cy="30" r="1.2" fill="rgba(255,255,255,0.30)"/><circle cx="196" cy="22" r="1.2" fill="rgba(255,255,255,0.30)"/><circle cx="272" cy="92" r="1.2" fill="rgba(255,255,255,0.30)"/><circle cx="286" cy="52" r="1.2" fill="rgba(255,255,255,0.30)"/><circle cx="20" cy="30" r="1.2" fill="rgba(255,255,255,0.30)"/><circle cx="110" cy="96" r="1.2" fill="rgba(255,255,255,0.30)"/><circle cx="198" cy="100" r="1.2" fill="rgba(255,255,255,0.30)"/>
      <g transform="rotate(35 50 60)"><rect x="42" y="14" width="16" height="64" rx="3" fill="#040506" stroke="rgba(255,255,255,0.30)"/>
      <path d="M42 78 L50 96 L58 78 Z" fill="none" stroke="rgba(255,255,255,0.30)" strokeLinejoin="round"/><line x1="42" y1="26" x2="58" y2="26" stroke="rgba(255,255,255,0.14)"/></g>
      <g transform="rotate(35 86 58)"><rect x="80" y="12" width="12" height="62" rx="6" fill="#040506" stroke="rgba(255,255,255,0.30)"/>
      <path d="M81 74 C81 84 84 92 86 96 C88 92 91 84 91 74 Z" fill="#040506" stroke="rgba(255,255,255,0.30)" strokeLinejoin="round"/><line x1="80" y1="62" x2="92" y2="62" stroke="rgba(255,255,255,0.14)"/></g>
      <circle cx="154" cy="80" r="44" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.30)"/>
      <path d="M122.9 111.1 A44 44 0 0 1 185.1 48.9 Z" fill="rgba(255,255,255,0.07)"/>
      <line x1="122.9" y1="111.1" x2="185.1" y2="48.9" stroke="rgba(255,255,255,0.30)"/>
      <g className="ab-ill-spin"><path d="M236 15 L239 27 L251 30 L239 33 L236 45 L233 33 L221 30 L233 27 Z" fill="rgba(255,255,255,0.04)" stroke="rgba(236, 72, 153, 0.75)" strokeLinejoin="round"/></g>
      <path d="M214 74 q8 -7 16 0 t16 0 t16 0 t16 0" fill="none" stroke="rgba(255,255,255,0.30)" strokeLinecap="round"/>
      <path d="M222 86 q8 -7 16 0 t16 0 t16 0" fill="none" stroke="rgba(255,255,255,0.14)" strokeLinecap="round"/>
    </IllustrationSvg>
  );
};

export const ProjectManagementIllustration = () => {
  const glowId = useId();
  return (
    <IllustrationSvg>
      <defs><radialGradient id={glowId} cx="50%" cy="0%" r="70%"><stop offset="0" stopColor="rgb(16, 185, 129)" stopOpacity="0.16"/><stop offset="1" stopColor="rgb(16, 185, 129)" stopOpacity="0"/></radialGradient></defs><g transform="translate(0 8)"><rect x="20" y="10" width="80" height="120" rx="6" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.14)"/><line x1="30" y1="24" x2="60" y2="24" stroke="rgba(255,255,255,0.30)" strokeWidth="3" strokeLinecap="round"/><rect x="110" y="10" width="80" height="120" rx="6" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.14)"/><line x1="120" y1="24" x2="160" y2="24" stroke="rgba(255,255,255,0.30)" strokeWidth="3" strokeLinecap="round"/><rect x="200" y="10" width="80" height="120" rx="6" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.14)"/><line x1="210" y1="24" x2="234" y2="24" stroke="rgba(255,255,255,0.30)" strokeWidth="3" strokeLinecap="round"/>
      <rect x="28" y="34" width="64" height="22" rx="4" fill="#040506" stroke="rgba(255,255,255,0.30)"/><line x1="36" y1="45" x2="82" y2="45" stroke="rgba(255,255,255,0.14)" strokeWidth="3" strokeLinecap="round"/><rect x="28" y="62" width="64" height="22" rx="4" fill="#040506" stroke="rgba(255,255,255,0.30)"/><line x1="36" y1="73" x2="70" y2="73" stroke="rgba(255,255,255,0.14)" strokeWidth="3" strokeLinecap="round"/><rect x="28" y="90" width="64" height="22" rx="4" fill="#040506" stroke="rgba(255,255,255,0.30)"/><line x1="36" y1="101" x2="76" y2="101" stroke="rgba(255,255,255,0.14)" strokeWidth="3" strokeLinecap="round"/>
      <rect x="118" y="62" width="64" height="22" rx="4" fill="#040506" stroke="rgba(255,255,255,0.30)"/><line x1="126" y1="73" x2="156" y2="73" stroke="rgba(255,255,255,0.14)" strokeWidth="3" strokeLinecap="round"/>
      <rect x="208" y="34" width="64" height="22" rx="4" fill="#040506" stroke="rgba(255,255,255,0.30)"/><line x1="216" y1="45" x2="252" y2="45" stroke="rgba(255,255,255,0.14)" strokeWidth="3" strokeLinecap="round"/><polyline points="260,45 263,48 269,42" fill="none" stroke="rgba(255,255,255,0.30)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><rect x="208" y="62" width="64" height="22" rx="4" fill="#040506" stroke="rgba(255,255,255,0.30)"/><line x1="216" y1="73" x2="252" y2="73" stroke="rgba(255,255,255,0.14)" strokeWidth="3" strokeLinecap="round"/><polyline points="260,73 263,76 269,70" fill="none" stroke="rgba(255,255,255,0.30)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M98 45 C 112 30, 116 30, 124 36" fill="none" stroke="rgba(255,255,255,0.14)" strokeDasharray="3 4" strokeLinecap="round"/>
      <g className="ab-ill-move"><rect x="118" y="34" width="64" height="22" rx="4" fill="#040506" stroke="rgba(16, 185, 129, 0.75)"/>
      <line x1="126" y1="45" x2="160" y2="45" stroke="rgba(255,255,255,0.14)" strokeWidth="3" strokeLinecap="round"/></g></g>
    </IllustrationSvg>
  );
};

/** Illustration of each service, by its id in ServiceList */
export const SERVICE_ILLUSTRATIONS = {
  uiux: UiUxIllustration,
  ecommerce: EcommerceIllustration,
  media: MediaIllustration,
  frontEnd: FrontEndIllustration,
  artDirection: ArtDirectionIllustration,
  projectManagement: ProjectManagementIllustration,
} as const;
