import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, MOTION_TOKENS, prefersReducedMotion, SplitText } from '../../lib/motion';

const STUDIO_PILLARS = [
  {
    number: '01',
    label: 'Personalised Direction',
    text: 'Every residence is shaped around the rhythms, routines, and quiet preferences of the people who live there.',
  },
  {
    number: '02',
    label: 'Attention to Detail',
    text: 'From architectural proportions and millwork joints to natural stone and warm lighting, every decision is intentional.',
  },
  {
    number: '03',
    label: 'Budget & Coordination',
    text: 'Clear budgeting, transparent communication, and disciplined project coordination support the creative vision from start to finish.',
  },
] as const;

export function StudioIntro() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const eyebrowRef = useRef<HTMLParagraphElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const topDividerRef = useRef<HTMLDivElement | null>(null);
  const statementRef = useRef<HTMLParagraphElement | null>(null);
  const introParaRef = useRef<HTMLParagraphElement | null>(null);
  const pillarsDividerRef = useRef<HTMLDivElement | null>(null);
  const pillarsGridRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const pillars = pillarsGridRef.current
        ? Array.from(pillarsGridRef.current.children)
        : [];

      if (prefersReducedMotion()) {
        gsap.from(
          [
            eyebrowRef.current,
            headingRef.current,
            statementRef.current,
            introParaRef.current,
            ...pillars,
          ].filter(Boolean),
          {
            opacity: 0,
            duration: 0.35,
            stagger: 0.04,
            ease: 'power1.out',
            clearProps: 'opacity',
            scrollTrigger: {
              trigger: section,
              start: 'top 85%',
              once: true,
            },
          }
        );
        return;
      }

      const mm = gsap.matchMedia();

      const setupAnimations = (isMobile: boolean) => {
        const headingSplit = headingRef.current
          ? SplitText.create(headingRef.current, { type: 'lines', mask: 'lines' })
          : null;
        const statementSplit =
          !isMobile && statementRef.current
            ? SplitText.create(statementRef.current, { type: 'lines', mask: 'lines' })
            : null;

        if (eyebrowRef.current) {
          gsap.from(eyebrowRef.current, {
            opacity: 0,
            y: isMobile ? 10 : 14,
            duration: 0.7,
            ease: MOTION_TOKENS.easeOut,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: eyebrowRef.current,
              start: 'top 85%',
              once: true,
            },
          });
        }

        if (headingSplit?.lines.length) {
          gsap.from(headingSplit.lines, {
            yPercent: 110,
            duration: MOTION_TOKENS.textDuration,
            stagger: MOTION_TOKENS.stagger,
            ease: MOTION_TOKENS.easeOut,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: headingRef.current,
              start: 'top 85%',
              once: true,
            },
          });
        }

        if (topDividerRef.current) {
          gsap.from(topDividerRef.current, {
            scaleX: 0,
            transformOrigin: 'left center',
            duration: MOTION_TOKENS.textDuration,
            ease: MOTION_TOKENS.easeOut,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: topDividerRef.current,
              start: 'top 85%',
              once: true,
            },
          });
        }

        if (statementSplit?.lines.length) {
          gsap.from(statementSplit.lines, {
            yPercent: 110,
            duration: MOTION_TOKENS.textDuration,
            stagger: MOTION_TOKENS.stagger,
            ease: MOTION_TOKENS.easeOut,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: statementRef.current,
              start: 'top 85%',
              once: true,
            },
          });
        } else if (isMobile && statementRef.current) {
          gsap.from(statementRef.current, {
            opacity: 0,
            y: 14,
            duration: MOTION_TOKENS.textDuration,
            ease: MOTION_TOKENS.easeOut,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: statementRef.current,
              start: 'top 85%',
              once: true,
            },
          });
        }

        if (introParaRef.current) {
          gsap.from(introParaRef.current, {
            opacity: 0,
            y: isMobile ? 14 : 22,
            duration: MOTION_TOKENS.textDuration,
            ease: MOTION_TOKENS.easeOut,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: introParaRef.current,
              start: 'top 85%',
              once: true,
            },
          });
        }

        if (pillarsDividerRef.current) {
          gsap.from(pillarsDividerRef.current, {
            scaleX: 0,
            transformOrigin: 'left center',
            duration: MOTION_TOKENS.textDuration,
            ease: MOTION_TOKENS.easeOut,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: pillarsDividerRef.current,
              start: 'top 85%',
              once: true,
            },
          });
        }

        if (pillars.length) {
          gsap.from(pillars, {
            opacity: 0,
            y: isMobile ? 16 : 26,
            duration: MOTION_TOKENS.textDuration,
            stagger: MOTION_TOKENS.stagger,
            ease: MOTION_TOKENS.easeOut,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: pillarsGridRef.current,
              start: 'top 85%',
              once: true,
            },
          });
        }

        return () => {
          headingSplit?.revert();
          statementSplit?.revert();
        };
      };

      mm.add('(min-width: 768px)', () => setupAnimations(false));
      mm.add('(max-width: 767px)', () => setupAnimations(true));
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="studio"
      aria-label="Architectural Philosophy"
      className="bg-ivory text-charcoal px-6 sm:px-10 lg:px-16 py-28 md:py-40 border-t border-stone"
    >
      <div className="max-w-[1380px] mx-auto">
        {/* Magazine Opening Spread Header */}
        <div className="pb-12 md:pb-16">
          <p
            ref={eyebrowRef}
            className="font-sans text-[10px] md:text-[11px] font-medium tracking-[0.28em] uppercase text-taupe mb-6"
          >
            01 &nbsp;/&nbsp; ARCHITECTURAL PHILOSOPHY
          </p>
          <h2
            ref={headingRef}
            className="font-serif font-normal text-[42px] sm:text-[58px] lg:text-[76px] leading-[1.02] tracking-[-0.015em] text-espresso max-w-4xl"
          >
            A Different Perspective on Living.
          </h2>
        </div>

        <div ref={topDividerRef} className="h-px bg-taupe/35 w-full" aria-hidden="true" />

        {/* Offset Editorial Statement & Introductory Paragraph */}
        <div className="py-14 md:py-20 lg:pl-[22%]">
          <p
            ref={statementRef}
            className="font-serif text-[26px] sm:text-[34px] lg:text-[40px] leading-[1.28] text-espresso max-w-3xl"
          >
            Interiors shaped with restraint, natural warmth, and an unwavering respect for how you
            move through your home.
          </p>
          <p
            ref={introParaRef}
            className="font-sans text-[15px] leading-[1.85] text-charcoal/80 max-w-xl mt-7"
          >
            CB Interior Design is a Miami residential studio led by Celina Basagoitia. Rather than
            imposing a repeatable template, every project begins with a quiet study of how a home is
            actually lived in—balancing natural light, tactile materials, and architectural
            proportion.
          </p>
        </div>

        {/* Three Numbered Principles with Fine Dividers */}
        <div ref={pillarsDividerRef} className="h-px bg-taupe/35 w-full" aria-hidden="true" />
        <div ref={pillarsGridRef} className="grid grid-cols-1 md:grid-cols-3">
          {STUDIO_PILLARS.map((pillar, idx) => (
            <div
              key={pillar.number}
              className={`pt-8 pb-6 md:py-10 ${
                idx > 0 ? 'border-t md:border-t-0 md:border-l border-taupe/30 md:pl-8 lg:pl-10' : ''
              } ${idx < 2 ? 'md:pr-8 lg:pr-10' : ''}`}
            >
              <div className="flex items-baseline justify-between mb-4">
                <span className="font-sans text-[10px] tracking-[0.26em] text-taupe">
                  {pillar.number}
                </span>
                <span className="block w-8 h-px bg-taupe/40" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-[24px] lg:text-[26px] text-espresso mb-3">
                {pillar.label}
              </h3>
              <p className="font-sans text-[14px] leading-[1.8] text-charcoal/75">
                {pillar.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
