import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { gsap, MOTION_TOKENS, prefersReducedMotion, SplitText } from '../../lib/motion';

export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const mediaWrapRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const eyebrowRef = useRef<HTMLParagraphElement | null>(null);
  const desktopHeadlineRef = useRef<HTMLSpanElement | null>(null);
  const mobileHeadlineRef = useRef<HTMLSpanElement | null>(null);
  const subtitleRef = useRef<HTMLParagraphElement | null>(null);
  const ctaWrapRef = useRef<HTMLDivElement | null>(null);
  const bottomBarRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const mediaWrap = mediaWrapRef.current;
      const content = contentRef.current;
      if (!section || !mediaWrap || !content) return;

      if (prefersReducedMotion()) {
        gsap.from([content, bottomBarRef.current].filter(Boolean), {
          opacity: 0,
          duration: 0.35,
          ease: 'power1.out',
          clearProps: 'opacity',
        });
        return;
      }

      const mm = gsap.matchMedia();

      // Desktop & Tablet (>= 768px): full load sequence + scrubbed parallax & text fade
      mm.add('(min-width: 768px)', () => {
        const split = desktopHeadlineRef.current
          ? SplitText.create(desktopHeadlineRef.current, {
              type: 'lines',
              mask: 'lines',
            })
          : null;

        const buttons = ctaWrapRef.current
          ? Array.from(ctaWrapRef.current.children)
          : [];

        const tl = gsap.timeline({
          defaults: { ease: MOTION_TOKENS.easeOut },
        });

        tl.fromTo(
          mediaWrap,
          { scale: 1.08 },
          { scale: 1, duration: 1.8, ease: MOTION_TOKENS.easeOut },
          0
        );

        if (eyebrowRef.current) {
          tl.from(
            eyebrowRef.current,
            { opacity: 0, y: 12, duration: 0.7 },
            0.15
          );
        }

        if (split?.lines.length) {
          tl.from(
            split.lines,
            {
              yPercent: 110,
              duration: MOTION_TOKENS.textDuration,
              stagger: MOTION_TOKENS.stagger,
              clearProps: 'transform',
            },
            0.25
          );
        }

        if (subtitleRef.current) {
          tl.from(
            subtitleRef.current,
            { opacity: 0, y: 18, duration: 0.85, clearProps: 'transform,opacity' },
            0.55
          );
        }

        if (buttons.length) {
          tl.from(
            buttons,
            {
              opacity: 0,
              y: 16,
              duration: 0.75,
              stagger: MOTION_TOKENS.stagger,
              clearProps: 'transform,opacity',
            },
            0.75
          );
        }

        if (bottomBarRef.current) {
          tl.from(
            bottomBarRef.current,
            { opacity: 0, duration: 0.7, clearProps: 'opacity' },
            0.9
          );
        }

        // Scroll parallax on photo + scrubbed text fade out
        gsap.to(mediaWrap, {
          yPercent: 12,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        gsap.to(content, {
          opacity: 0,
          y: -24,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: '75% top',
            scrub: true,
          },
        });

        return () => {
          split?.revert();
        };
      });

      // Mobile (< 768px): load sequence with shorter distances, no parallax
      mm.add('(max-width: 767px)', () => {
        const split = mobileHeadlineRef.current
          ? SplitText.create(mobileHeadlineRef.current, {
              type: 'lines',
              mask: 'lines',
            })
          : null;

        const buttons = ctaWrapRef.current
          ? Array.from(ctaWrapRef.current.children)
          : [];

        const tl = gsap.timeline({
          defaults: { ease: MOTION_TOKENS.easeOut },
        });

        tl.fromTo(
          mediaWrap,
          { scale: 1.08 },
          { scale: 1, duration: 1.8, ease: MOTION_TOKENS.easeOut },
          0
        );

        if (eyebrowRef.current) {
          tl.from(
            eyebrowRef.current,
            { opacity: 0, y: 8, duration: 0.65 },
            0.15
          );
        }

        if (split?.lines.length) {
          tl.from(
            split.lines,
            {
              yPercent: 110,
              duration: MOTION_TOKENS.textDuration,
              stagger: MOTION_TOKENS.stagger,
              clearProps: 'transform',
            },
            0.25
          );
        }

        if (subtitleRef.current) {
          tl.from(
            subtitleRef.current,
            { opacity: 0, y: 12, duration: 0.8, clearProps: 'transform,opacity' },
            0.55
          );
        }

        if (buttons.length) {
          tl.from(
            buttons,
            {
              opacity: 0,
              y: 12,
              duration: 0.7,
              stagger: MOTION_TOKENS.stagger,
              clearProps: 'transform,opacity',
            },
            0.75
          );
        }

        if (bottomBarRef.current) {
          tl.from(
            bottomBarRef.current,
            { opacity: 0, duration: 0.65, clearProps: 'opacity' },
            0.9
          );
        }

        return () => {
          split?.revert();
        };
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="top"
      aria-label="CB Interior Design Hero"
      className="relative w-full h-[100svh] min-h-[680px] max-h-[1120px] overflow-hidden bg-espresso text-ivory flex flex-col justify-between"
    >
      {/* Responsive Temporary Placeholder Architectural Photography */}
      <div ref={mediaWrapRef} className="absolute inset-0 w-full h-full will-change-transform">
        <picture className="block w-full h-full">
          <source
            media="(min-width: 768px)"
            srcSet="/images/placeholders/hero-desktop-placeholder.webp"
          />
          <img
            src="/images/placeholders/hero-mobile-placeholder.webp"
            alt="Luxury cantilevered limestone and timber Miami residence at sunset twilight with illuminated interior living spaces and pool reflection"
            fetchPriority="high"
            decoding="sync"
            className="w-full h-full object-cover object-center"
          />
        </picture>
      </div>

      {/* Subtle architectural contrast scrim for legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-black/30 pointer-events-none"
      />

      {/* Top Spacer for Fixed Header */}
      <div className="relative z-10 h-20 md:h-24 shrink-0" aria-hidden="true" />

      {/* Center Editorial Lockup */}
      <div ref={contentRef} className="relative z-10 max-w-4xl mx-auto px-6 text-center my-auto">
        <p
          ref={eyebrowRef}
          className="font-sans text-[10px] md:text-[11px] font-medium tracking-[0.32em] md:tracking-[0.34em] uppercase text-ivory/90 mb-4 md:mb-5"
        >
          INTERIOR DESIGN STUDIO
        </p>

        {/* Desktop & Tablet 2-line H1; Mobile 3-line H1 matching reference */}
        <h1 className="font-serif font-normal text-white text-[42px] min-[390px]:text-[46px] md:text-[62px] lg:text-[74px] xl:text-[82px] leading-[1.06] md:leading-[1.03] tracking-[-0.01em]">
          <span ref={desktopHeadlineRef} className="hidden md:block">
            <span className="block">Spaces Designed</span>
            <span className="block">Around the Way You Live.</span>
          </span>
          <span ref={mobileHeadlineRef} className="block md:hidden">
            <span className="block">Spaces Designed</span>
            <span className="block">Around the Way</span>
            <span className="block">You Live.</span>
          </span>
        </h1>

        <p
          ref={subtitleRef}
          className="font-sans font-light text-[13.5px] md:text-[16px] lg:text-[17px] leading-[1.6] text-ivory/90 max-w-[330px] md:max-w-[590px] mx-auto mt-5 md:mt-6"
        >
          Thoughtfully designed interiors, shaped around your lifestyle, your vision and the details
          that make a space feel like home.
        </p>

        {/* CTAs: Side-by-side on Desktop/Tablet, Stacked on Mobile */}
        <div
          ref={ctaWrapRef}
          className="mt-7 md:mt-9 flex flex-col md:flex-row items-center justify-center gap-3 md:gap-4 max-w-[260px] md:max-w-none mx-auto"
        >
          <a
            href="#projects"
            className="w-full md:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-ivory text-espresso hover:bg-stone transition-colors px-7 py-3.5 font-sans text-[11px] font-medium tracking-[0.2em] uppercase"
          >
            <span>Explore Projects</span>
            <ArrowRight className="w-3.5 h-3.5 stroke-[1.5]" aria-hidden="true" />
          </a>

          <a
            href="#contact"
            className="w-full md:w-auto inline-flex items-center justify-center rounded-full border border-ivory/65 text-ivory hover:bg-ivory/10 transition-colors px-7 py-3.5 font-sans text-[11px] font-medium tracking-[0.2em] uppercase"
          >
            Book a Consultation
          </a>
        </div>
      </div>

      {/* Bottom Micro-Indicator Bar */}
      <div ref={bottomBarRef} className="relative z-10 w-full px-4 sm:px-10 lg:px-14 pb-5 md:pb-7">
        <div className="max-w-[1380px] mx-auto flex items-center justify-between gap-2 font-sans text-[7.5px] min-[390px]:text-[8px] sm:text-[10px] lg:text-[11px] tracking-[0.1em] min-[390px]:tracking-[0.12em] sm:tracking-[0.22em] lg:tracking-[0.24em] uppercase text-ivory/80">
          <span className="whitespace-nowrap">MIAMI &nbsp;|&nbsp; RESIDENTIAL INTERIORS</span>

          <a
            href="#studio"
            className="inline-flex items-center gap-1 sm:gap-1.5 hover:text-ivory transition-colors whitespace-nowrap"
          >
            <span>Scroll to Explore</span>
            <ArrowDown className="w-2.5 h-2.5 sm:w-3 sm:h-3 stroke-[1.5]" aria-hidden="true" />
          </a>

          <div className="hidden sm:inline-flex items-center gap-3 whitespace-nowrap">
            <span>CB INTERIORS</span>
            <span className="block w-8 h-px bg-ivory/45" aria-hidden="true" />
            <svg
              width="12"
              height="12"
              viewBox="0 0 16 16"
              fill="currentColor"
              aria-hidden="true"
              className="text-ivory/80"
            >
              <path d="M8 0L9.6 6.4L16 8L9.6 9.6L8 16L6.4 9.6L0 8L6.4 6.4L8 0Z" />
            </svg>
          </div>

          <div className="sm:hidden inline-flex items-center gap-1.5 whitespace-nowrap">
            <span>CB INTERIORS</span>
            <span className="block w-3.5 h-px bg-ivory/45" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
