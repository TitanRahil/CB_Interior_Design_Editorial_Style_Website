import { useEffect, useRef } from 'react';
import { gsap, MOTION_TOKENS, prefersReducedMotion } from '../../lib/motion';

interface PageTransitionProps {
  active: boolean;
  label: string;
  onMidpoint: () => void;
  onComplete: () => void;
}

export function PageTransition({
  active,
  label,
  onMidpoint,
  onComplete,
}: PageTransitionProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLParagraphElement | null>(null);
  const onMidpointRef = useRef(onMidpoint);
  const onCompleteRef = useRef(onComplete);

  onMidpointRef.current = onMidpoint;
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (!active) return;

    if (prefersReducedMotion()) {
      onMidpointRef.current();
      onCompleteRef.current();
      return;
    }

    const panel = panelRef.current;
    const labelEl = labelRef.current;
    if (!panel) {
      onMidpointRef.current();
      onCompleteRef.current();
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        onCompleteRef.current();
      },
    });

    gsap.set(panel, { yPercent: 100, autoAlpha: 1 });
    if (labelEl) {
      gsap.set(labelEl, { opacity: 0, y: 14 });
    }

    // Slide up (~0.55s) -> swap route at midpoint -> hold briefly -> exit upward (~0.55s) = ~1.2s total
    tl.to(panel, {
      yPercent: 0,
      duration: 0.55,
      ease: MOTION_TOKENS.easePage,
    });

    if (labelEl) {
      tl.to(
        labelEl,
        { opacity: 1, y: 0, duration: 0.3, ease: MOTION_TOKENS.easeOut },
        '-=0.25'
      );
    }

    tl.add(() => {
      onMidpointRef.current();
    });

    if (labelEl) {
      tl.to(
        labelEl,
        { opacity: 0, y: -10, duration: 0.2, ease: 'power2.in' },
        '+=0.1'
      );
    }

    tl.to(panel, {
      yPercent: -100,
      duration: 0.55,
      ease: MOTION_TOKENS.easePage,
    });

    return () => {
      tl.kill();
    };
  }, [active]);

  if (!active || prefersReducedMotion()) return null;

  return (
    <div
      ref={panelRef}
      aria-hidden="true"
      className="fixed inset-0 z-[70] bg-ivory text-espresso flex items-center justify-center px-6 pointer-events-auto border-t border-b border-taupe/25 will-change-transform"
    >
      <p
        ref={labelRef}
        className="font-serif text-[30px] sm:text-[44px] lg:text-[54px] text-espresso text-center leading-tight max-w-3xl"
      >
        {label}
      </p>
    </div>
  );
}
