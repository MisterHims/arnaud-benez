'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useAnimationFrame, useInView, useMotionValue } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

import { Logo, LogoName } from "../../ui/Logo";

// label: the client's name, read by screen readers (the logo is its only mark)
const TRUSTED_LOGOS: { name: LogoName; label: string; className: string }[] = [
  { name: "Leclerc-custom", label: "E.Leclerc", className: "h-13 w-auto" },
  { name: "Ticketmaster", label: "Ticketmaster", className: "h-10 w-auto" },
  { name: "Voyages-Leclerc", label: "Voyages E.Leclerc", className: "h-14 w-auto" },
  { name: "HeroUI", label: "HeroUI", className: "h-12 w-auto" },
  { name: "DogFidelity", label: "DogFidelity", className: "h-12 w-auto" },
  { name: "Delaveine", label: "Delaveine", className: "h-10 w-auto" },
  { name: "Zigoh", label: "Zigoh", className: "h-12 w-auto" },
  { name: "Inmac", label: "Inmac", className: "h-14 w-auto" },
  { name: "Vocajob", label: "Vocajob", className: "h-13 w-auto" },
];

/** Scrolling speed, in px/s: the same on every screen, whatever the gap
 *  between the logos (and so the length of the band) */
const SPEED = 55;
/** Time constant of the speed easing, in ms: smooth stop and restart */
const SPEED_EASING = 400;

export const TrustedBy = () => {
  const t = useTranslations('Works');
  const reduceMotion = usePrefersReducedMotion();

  // Scrolled frame by frame (not a CSS animation, whose pause is instant):
  // hovering the band eases the speed down to 0, leaving it eases it back up
  const bandRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);
  const inView = useInView(bandRef);
  const x = useMotionValue(0);
  const speed = useRef(0);
  const [hovering, setHovering] = useState(false);
  const [groupWidth, setGroupWidth] = useState(0);

  useEffect(() => {
    const group = groupRef.current;
    if (!group) return;
    const measure = () => setGroupWidth(group.offsetWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(group);
    return () => observer.disconnect();
  }, []);

  // Elapsed time measured here: framer's own delta is capped at 40ms, which
  // slowed the band down whenever frames came less often
  const lastTime = useRef<number | null>(null);
  useAnimationFrame((time) => {
    const delta = lastTime.current === null ? 0 : Math.min(time - lastTime.current, 100);
    lastTime.current = time;
    if (!inView || !groupWidth) return;
    const target = reduceMotion || hovering ? 0 : SPEED;
    speed.current += (target - speed.current) * (1 - Math.exp(-delta / SPEED_EASING));
    let next = x.get() - (speed.current * delta) / 1000;
    if (next <= -groupWidth) next += groupWidth; // seamless loop (group B repeats group A)
    x.set(next);
  });

  return (
    <div className="relative w-full flex flex-col items-center pt-20 md:pt-24 pb-4 overflow-hidden">

      <h3 className="type-heading-lg text-secondary mb-14 md:mb-16 text-center px-4">
        {t('trustedBy')}
      </h3>

      {/* Moving content (WCAG 2.2.2): pauses while the band is hovered, and
          stays still for visitors who asked for reduced motion */}
      <div
        ref={bandRef}
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
        className="relative w-full overflow-hidden"
        style={{
          maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)'
        }}
      >

        <motion.div className="flex w-max" style={{ x }}>
          {/* The list, then its copy (hidden from screen readers), for the
              seamless loop. Logos in white at 50%, each at its own height */}
          {(['a', 'b'] as const).map((group) => (
            <div
              key={group}
              ref={group === 'a' ? groupRef : undefined}
              aria-hidden={group === 'b' ? true : undefined}
              className="flex items-center gap-16 md:gap-32 xl:gap-64 pr-16 md:pr-32 xl:pr-64"
            >
              {TRUSTED_LOGOS.map((logo) => (
                // Phones: logos at 70% of their size (zoom, unlike scale,
                // shrinks their layout box too, so the gaps stay as designed)
                <div key={`${group}-${logo.name}`} className="shrink-0 opacity-50 max-md:[zoom:0.7]">
                  <Logo name={logo.name} role="img" aria-label={logo.label} className={`${logo.className} text-white`} />
                </div>
              ))}
            </div>
          ))}
        </motion.div>

      </div>
    </div>
  );
};