import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import type Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);

export const MOTION_TOKENS = {
  easeOut: 'expo.out',
  easePage: 'power4.inOut',
  hoverDuration: 0.4,
  textDuration: 0.9,
  imageDuration: 1.4,
  stagger: 0.08,
  navOffset: -96,
} as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function scrollToAnchor(hash: string, lenis?: Lenis | null): void {
  const target = document.querySelector<HTMLElement>(hash);
  if (!target) return;

  if (lenis && !prefersReducedMotion()) {
    lenis.scrollTo(target, { offset: MOTION_TOKENS.navOffset });
    return;
  }

  const top = target.getBoundingClientRect().top + window.scrollY + MOTION_TOKENS.navOffset;
  window.scrollTo({ top: Math.max(0, top), behavior: 'auto' });
}

export { gsap, ScrollTrigger, SplitText };
