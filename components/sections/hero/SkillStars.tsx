'use client';

import { motion, MotionValue } from 'framer-motion';
import { cn } from '@/lib/utils';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { CSSProperties, KeyboardEvent, PointerEvent, useEffect, useRef, useState } from 'react';

/** Where a skill star leads: a page section, or a logo in the skills grid. */
export type SkillTarget = { section: string } | { skill: string };

interface SkillStarsProps {
  x: MotionValue<number>;
  y: MotionValue<number>;
  opacity?: MotionValue<number>;
  /** Stars only react once the ship has landed. */
  interactive?: boolean;
  onStarClick: (target: SkillTarget) => void;
}

const SKILLS: {
  id: string;
  label: string;
  /** Hover color: the tool's brand color; Branding and UI Design take the
      color of their "What I do" card (Art Direction, UI/UX Design). None:
      the star stays as is on hover */
  color?: string;
  /** How strong the color shows on hover, 0 → 1 (default 1): halo, glows
      and the branches' saturation (mixed with white) */
  intensity?: number;
  type: 'major' | 'minor';
  top: number;
  left: number;
  appearanceDelay: number;
  target: SkillTarget;
}[] = [
  { id: 'branding', label: 'Branding', color: '#ec4899', intensity: 0.3, type: 'major', top: 20, left: 15, appearanceDelay: 0.5, target: { section: 'what-i-do' } },
  { id: 'ui', label: 'UI Design', color: '#3b82f6', type: 'major', top: 30, left: 80, appearanceDelay: 1.0, target: { section: 'what-i-do' } },
  { id: 'typescript', label: 'TypeScript', color: '#3178c6', type: 'minor', top: 15, left: 60, appearanceDelay: 1.5, target: { skill: 'TypeScript' } },
  { id: 'nextjs', label: 'Next.js', color: '#ffffff', intensity: 0.2, type: 'minor', top: 50, left: 10, appearanceDelay: 2.0, target: { skill: 'NextJS' } },
  { id: 'react', label: 'React', color: '#61dafb', intensity: 0.45, type: 'minor', top: 60, left: 85, appearanceDelay: 2.5, target: { skill: 'React' } },
  { id: 'tailwind', label: 'Tailwind', color: '#38bdf8', intensity: 0.45, type: 'minor', top: 10, left: 40, appearanceDelay: 3.0, target: { skill: 'Tailwind CSS' } },
  { id: 'figma', label: 'Figma', color: '#a259ff', intensity: 0.7, type: 'minor', top: 40, left: 90, appearanceDelay: 3.5, target: { skill: 'Figma' } },
  { id: 'claudecode', label: 'Claude Code', color: '#d97757', intensity: 0.45, type: 'minor', top: 62, left: 30, appearanceDelay: 4.0, target: { skill: 'Claude Code' } },
];

/**
 * Hint, once per visit: once all the stars are out, they light up one after
 * the other (left to right) in their color, so the visitor sees they are not
 * ordinary stars. Skipped if a star was already hovered.
 */
const HINT_SESSION_KEY = 'ab:stars-hinted';
const HINT_ORDER = [...SKILLS].sort((a, b) => a.left - b.left).map((s) => s.id);
const HINT_START_PAUSE = 600; // ms after the last star has appeared
const HINT_STEP = 160; // ms between two stars
const HINT_LIT = 550; // ms each star stays lit (reduced motion: all at once, longer)
const HINT_LIT_STILL = 900;
/** Last star's appearance (delay + fade-in), in ms */
const STARS_OUT = Math.max(...SKILLS.map((s) => s.appearanceDelay)) * 1000 + 800;

const hintSeen = () => {
  try {
    return sessionStorage.getItem(HINT_SESSION_KEY) === '1';
  } catch {
    return true; // Storage unavailable: no hint rather than one on every visit
  }
};
const markHintSeen = () => {
  try {
    sessionStorage.setItem(HINT_SESSION_KEY, '1');
  } catch {
    // Storage unavailable: nothing to remember
  }
};
/** A reload of the home page is a new visit: the hint plays again (see Hero) */
export const forgetSkillStarsHint = () => {
  try {
    sessionStorage.removeItem(HINT_SESSION_KEY);
  } catch {
    // Storage unavailable: nothing to forget
  }
};

/** Proximity: within this distance (px) of the mouse, a star starts to react */
const NEAR_RADIUS = 160;

const LensFlareStarIcon = ({ className, style }: { className?: string, style?: CSSProperties }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    className={className}
    style={style}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12 1V11M12 13V23M1 12H11M13 12H23 M6 6L10.5 10.5 M13.5 13.5L18 18 M18 6L13.5 10.5 M10.5 13.5L6 18"
      strokeWidth="0.5"
      strokeLinecap="round"
    />
    <path
      d="M12 0V24M0 12H24"
      strokeWidth="1"
      strokeLinecap="round"
    />
  </svg>
);

const fadeMaskStyle: CSSProperties = {
  maskImage: 'radial-gradient(circle at center, black 0%, transparent 55%)',
  WebkitMaskImage: 'radial-gradient(circle at center, black 0%, transparent 55%)',
};

export const SkillStars = ({ x, y, opacity, interactive = true, onStarClick }: SkillStarsProps) => {
  // Reduced motion: the stars glow once, no endless twinkling
  const reduceMotion = usePrefersReducedMotion();
  const [shouldAnimate, setShouldAnimate] = useState(!opacity);
  // Touch: the first tap reveals the label, the second one follows the star
  const [activeId, setActiveId] = useState<string | null>(null);
  const [lastPointerType, setLastPointerType] = useState<string>('mouse');
  // Stars lit by the hint
  const [litIds, setLitIds] = useState<string[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const starRefs = useRef<(HTMLDivElement | null)[]>([]);
  const shownAtRef = useRef(0);

  useEffect(() => {
    if (shouldAnimate) shownAtRef.current = performance.now();
  }, [shouldAnimate]);

  // HINT: once the stars are on screen and all out, the chain glint plays
  useEffect(() => {
    const container = containerRef.current;
    if (!shouldAnimate || !interactive || !container || hintSeen()) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const play = () => {
      if (hintSeen()) return;
      markHintSeen();
      if (reduceMotion) {
        setLitIds(HINT_ORDER);
        timers.push(setTimeout(() => setLitIds([]), HINT_LIT_STILL));
        return;
      }
      HINT_ORDER.forEach((id, i) => {
        timers.push(setTimeout(() => setLitIds((ids) => [...ids, id]), i * HINT_STEP));
        timers.push(setTimeout(() => setLitIds((ids) => ids.filter((x) => x !== id)), i * HINT_STEP + HINT_LIT));
      });
    };
    // On screen (most of it): not when opened on a section further down, and
    // checked again when it plays (the visitor may have scrolled on meanwhile)
    const onScreen = () => {
      const r = container.getBoundingClientRect();
      const visible = Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0);
      return visible >= 0.6 * Math.min(r.height, window.innerHeight);
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const wait = Math.max(0, STARS_OUT - (performance.now() - shownAtRef.current)) + HINT_START_PAUSE;
      timers.push(setTimeout(() => {
        if (onScreen()) play();
        else observer.observe(container);
      }, wait));
    }, { threshold: 0.6 });
    observer.observe(container);
    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
      setLitIds([]);
    };
  }, [shouldAnimate, interactive, reduceMotion]);

  // PROXIMITY (mouse only): the closer the pointer, the more a star grows and
  // takes its color (--near, 0 → 1), set directly on the elements
  useEffect(() => {
    const stars = starRefs.current;
    if (!interactive || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let frame = 0;
    let px = 0;
    let py = 0;
    const update = () => {
      frame = 0;
      for (const el of stars) {
        if (!el) continue;
        const r = el.getBoundingClientRect();
        const d = Math.hypot(px - (r.left + r.width / 2), py - (r.top + r.height / 2));
        const t = Math.max(0, 1 - d / NEAR_RADIUS);
        // Smoothstep: no hard edge at the radius
        el.style.setProperty('--near', (t * t * (3 - 2 * t)).toFixed(3));
      }
    };
    const onMove = (e: globalThis.PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      px = e.clientX;
      py = e.clientY;
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(frame);
      stars.forEach((el) => el?.style.setProperty('--near', '0'));
    };
  }, [interactive]);

  // Wait for container opacity to be visible before starting individual animations
  useEffect(() => {
    if (!opacity) return;
    const check = (latest: number) => {
      if (latest > 0.3) setShouldAnimate(true);
    };
    // Already visible (e.g. landing restored from the session): no change event will come
    if (opacity.get() > 0.3) queueMicrotask(() => setShouldAnimate(true));
    return opacity.on('change', check);
  }, [opacity]);

  const activate = (skill: (typeof SKILLS)[number]) => {
    if (!interactive) return;
    if (lastPointerType === 'touch' && activeId !== skill.id) {
      setActiveId(skill.id);
      return;
    }
    setActiveId(null);
    onStarClick(skill.target);
  };

  const onKeyDown = (e: KeyboardEvent, skill: (typeof SKILLS)[number]) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setActiveId(null);
      if (interactive) onStarClick(skill.target);
    }
  };

  return (
    <motion.div
      ref={containerRef}
      style={{ x, y, opacity }}
      className='absolute inset-0 z-20 pointer-events-none'
    >
      {SKILLS.map((skill, index) => {
        const isMajor = skill.type === 'major';
        const { appearanceDelay } = skill;
        const isActive = activeId === skill.id;
        // Lit by the hint: the hover look, without the label
        const isLit = isActive || litIds.includes(skill.id);
        const tinted = !!skill.color;
        const intensity = skill.intensity ?? 1;

        return (
          <motion.div
            key={skill.id}
            ref={(el) => { starRefs.current[index] = el; }}
            role="button"
            tabIndex={interactive && shouldAnimate ? 0 : -1}
            aria-label={skill.label}
            initial={{ opacity: 0, scale: 0 }}
            animate={shouldAnimate ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
            transition={{
              opacity: {
                delay: shouldAnimate ? appearanceDelay : 0,
                duration: 0.8,
                ease: [0.4, 0, 0.2, 1],
              },
              scale: {
                delay: shouldAnimate ? appearanceDelay : 0,
                duration: 0.8,
                ease: [0.4, 0, 0.2, 1],
              },
            }}
            className={cn(
              'absolute group flex flex-col items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-4 focus-visible:ring-offset-transparent',
              interactive ? 'pointer-events-auto cursor-pointer' : 'pointer-events-none'
            )}
            // --skill: the star's color on hover, focus or first tap, mixed
            // with white below full intensity (less saturated).
            // --skill-halo / --skill-shadow: the colored halo's opacity and
            // the glows' color, both scaled by the intensity.
            // --star-rest: the color at rest, tinted as the mouse gets near
            style={{
              top: `${skill.top}%`,
              left: `${skill.left}%`,
              '--skill': `color-mix(in srgb, ${skill.color} ${Math.round(100 - 73 * (1 - intensity))}%, white)`,
              '--skill-halo': 0.45 * intensity,
              '--skill-shadow': `color-mix(in srgb, ${skill.color} ${Math.round(100 * intensity)}%, transparent)`,
              '--star-rest': 'color-mix(in srgb, var(--skill) calc(var(--near, 0) * 70%), white)',
            } as CSSProperties}
            onPointerEnter={(e: PointerEvent) => { if (e.pointerType === 'mouse') markHintSeen(); }}
            onPointerDown={(e: PointerEvent) => setLastPointerType(e.pointerType)}
            onClick={() => activate(skill)}
            onKeyDown={(e) => onKeyDown(e, skill)}
            onBlur={() => setActiveId((id) => (id === skill.id ? null : id))}
          >
            {/* Remounted once the reduced motion preference is known (it is
                false on the server render): framer doesn't stop a running
                loop when only its transition changes */}
            <div
              key={reduceMotion ? 'still' : 'loop'}
              className={cn(
                "relative flex items-center justify-center p-4",
                // Proximity: up to 12% larger
                !reduceMotion && "scale-[calc(1+var(--near,0)*0.12)] transition-[scale] duration-200 ease-out"
              )}
            >

              {/* 1. BACK GLOW */}
              <motion.div
                animate={{
                  opacity: isMajor
                    ? [0.4, 0.6, 0.4, 0.6, 0.4]
                    : [0.15, 0.25, 0.15, 0.25, 0.15],
                }}
                transition={{
                  duration: 2.5,
                  repeat: reduceMotion ? 0 : Infinity,
                  ease: "easeInOut",
                  delay: shouldAnimate ? appearanceDelay + 0.8 : 0,
                }}
                className={cn(
                  "absolute bg-white rounded-full blur-md transition-all duration-500",
                  isMajor
                    ? "w-3 h-3 shadow-[0_0_8px_rgba(255,255,255,0.5)]"
                    : "w-4 h-4",
                  "group-hover:opacity-60 group-focus-visible:opacity-60",
                  tinted && "group-hover:bg-(--skill) group-focus-visible:bg-(--skill)",
                  isLit && "opacity-60",
                  isLit && tinted && "bg-(--skill)"
                )}
              />

              {/* 1b. HOVER HALO: the skill's color, outside the twinkling loop
                  (framer sets the back glow's opacity inline, so a hover class
                  can't raise it) */}
              {tinted && <div
                className={cn(
                  // At rest: shows as the mouse gets near (up to 60% of the hover halo)
                  "absolute rounded-full bg-(--skill) blur-md opacity-[calc(var(--near,0)*var(--skill-halo)*0.6)] transition-opacity duration-500",
                  isMajor ? "w-8 h-8" : "w-7 h-7",
                  "group-hover:opacity-(--skill-halo) group-focus-visible:opacity-(--skill-halo)",
                  isLit && "opacity-(--skill-halo)"
                )}
              />}

              {/* 2. SVG STAR */}
              <motion.div
                animate={{
                  opacity: isMajor
                    ? [0.8, 1, 0.8, 1, 0.8]
                    : [0.5, 0.7, 0.5, 0.7, 0.5],
                  scale: isMajor
                    ? [1, 1.05, 1, 1.05, 1]
                    : [1, 1.03, 1, 1.03, 1],
                }}
                transition={{
                  duration: 3,
                  repeat: reduceMotion ? 0 : Infinity,
                  ease: "easeInOut",
                  delay: shouldAnimate ? appearanceDelay + 0.8 : 0,
                }}
                className="z-10"
              >
                <LensFlareStarIcon
                  style={fadeMaskStyle}
                  className={cn(
                    tinted ? "text-(--star-rest)" : "text-white",
                    "transition-all duration-500 ease-out",
                    "group-hover:scale-110 group-hover:rotate-12 group-focus-visible:scale-110 group-focus-visible:rotate-12",
                    tinted && "group-hover:text-(--skill) group-focus-visible:text-(--skill)",
                    tinted && "group-hover:drop-shadow-[0_0_4px_var(--skill-shadow)] group-focus-visible:drop-shadow-[0_0_4px_var(--skill-shadow)]",
                    isActive && "scale-110 rotate-12",
                    // Hint: no turn with reduced motion
                    isLit && !isActive && !reduceMotion && "scale-110 rotate-12",
                    isLit && tinted && "text-(--skill) drop-shadow-[0_0_4px_var(--skill-shadow)]",
                    isMajor
                      ? "w-7 h-7 drop-shadow-[0_0_5px_rgba(255,255,255,0.6)]"
                      : "w-6 h-6 group-hover:opacity-100"
                  )}
                />
              </motion.div>

              {/* 3. CENTRAL CORE */}
              <motion.div
                animate={{
                  opacity: [0.8, 1, 0.8, 1, 0.8],
                  scale: [1, 1.1, 1, 1.1, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: reduceMotion ? 0 : Infinity,
                  ease: "easeInOut",
                  delay: shouldAnimate ? appearanceDelay + 0.8 : 0,
                }}
                className={cn(
                  // White-hot center, its halo takes the skill's color
                  "absolute bg-white rounded-full shadow-[0_0_12px_rgba(255,255,255,1)] blur-[1px] z-20 transition-shadow duration-500",
                  tinted && "group-hover:shadow-[0_0_12px_var(--skill-shadow)] group-focus-visible:shadow-[0_0_12px_var(--skill-shadow)]",
                  isLit && tinted && "shadow-[0_0_12px_var(--skill-shadow)]",
                  isMajor ? "w-[5px] h-[5px]" : "w-1 h-1"
                )}
              />
            </div>

            {/* LABEL: hover, keyboard focus, or first tap on touch screens */}
            <div
              className={cn(
                'absolute text-white font-extrabold text-[11px] uppercase tracking-[0.2em] whitespace-nowrap transition-all duration-300 transform',
                'opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 group-hover:translate-y-1',
                'group-focus-visible:opacity-100 group-focus-visible:scale-100 group-focus-visible:translate-y-1',
                isActive && 'opacity-100 scale-100 translate-y-1',
                isMajor ? 'bottom-14 font-bold' : 'bottom-12'
              )}
            >
              {skill.label}
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
};
