import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, MOTION_TOKENS, prefersReducedMotion, SplitText } from '../../lib/motion';

export function AboutCelina() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const firstNameRef = useRef<HTMLSpanElement | null>(null);
  const lastNameRef = useRef<HTMLSpanElement | null>(null);
  const metaBarRef = useRef<HTMLDivElement | null>(null);
  const statementRef = useRef<HTMLParagraphElement | null>(null);
  const bioColRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const paragraphs = bioColRef.current
        ? Array.from(bioColRef.current.children)
        : [];

      if (prefersReducedMotion()) {
        gsap.from(
          [
            firstNameRef.current,
            lastNameRef.current,
            metaBarRef.current,
            statementRef.current,
            ...paragraphs,
          ].filter(Boolean),
          {
            opacity: 0,
            duration: 0.35,
            stagger: 0.04,
            ease: 'power1.out',
            clearProps: 'opacity',
            scrollTrigger: { trigger: section, start: 'top 85%', once: true },
          }
        );
        return;
      }

      const mm = gsap.matchMedia();

      const setupAbout = (isMobile: boolean) => {
        const offset = isMobile ? 22 : 40;
        const statementSplit =
          !isMobile && statementRef.current
            ? SplitText.create(statementRef.current, { type: 'lines', mask: 'lines' })
            : null;

        if (firstNameRef.current) {
          gsap.from(firstNameRef.current, {
            x: -offset,
            opacity: 0,
            duration: MOTION_TOKENS.textDuration,
            ease: MOTION_TOKENS.easeOut,
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: firstNameRef.current, start: 'top 85%', once: true },
          });
        }

        if (lastNameRef.current) {
          gsap.from(lastNameRef.current, {
            x: offset,
            opacity: 0,
            duration: MOTION_TOKENS.textDuration,
            ease: MOTION_TOKENS.easeOut,
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: lastNameRef.current, start: 'top 85%', once: true },
          });
        }

        if (metaBarRef.current) {
          gsap.from(metaBarRef.current, {
            opacity: 0,
            y: 12,
            duration: 0.75,
            ease: MOTION_TOKENS.easeOut,
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: metaBarRef.current, start: 'top 85%', once: true },
          });
        }

        if (statementSplit?.lines.length) {
          gsap.from(statementSplit.lines, {
            yPercent: 110,
            duration: MOTION_TOKENS.textDuration,
            stagger: MOTION_TOKENS.stagger,
            ease: MOTION_TOKENS.easeOut,
            clearProps: 'transform',
            scrollTrigger: { trigger: statementRef.current, start: 'top 85%', once: true },
          });
        } else if (isMobile && statementRef.current) {
          gsap.from(statementRef.current, {
            opacity: 0,
            y: 14,
            duration: MOTION_TOKENS.textDuration,
            ease: MOTION_TOKENS.easeOut,
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: statementRef.current, start: 'top 85%', once: true },
          });
        }

        if (paragraphs.length) {
          gsap.from(paragraphs, {
            opacity: 0,
            y: isMobile ? 14 : 22,
            duration: MOTION_TOKENS.textDuration,
            stagger: MOTION_TOKENS.stagger,
            ease: MOTION_TOKENS.easeOut,
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: bioColRef.current, start: 'top 85%', once: true },
          });
        }

        return () => {
          statementSplit?.revert();
        };
      };

      mm.add('(min-width: 768px)', () => setupAbout(false));
      mm.add('(max-width: 767px)', () => setupAbout(true));
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-label="About Celina Basagoitia"
      className="bg-stone/55 text-charcoal px-6 sm:px-10 lg:px-16 py-28 md:py-40 border-t border-taupe/25 overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto">
        <div>
          <p className="font-sans text-[10px] md:text-[11px] font-medium tracking-[0.28em] uppercase text-taupe mb-6">
            05 &nbsp;/&nbsp; PRINCIPAL
          </p>

          {/* Monumental Typographic Treatment */}
          <h2 className="font-serif font-normal uppercase text-[42px] sm:text-[66px] lg:text-[88px] xl:text-[104px] leading-[0.95] tracking-[-0.02em] text-espresso">
            <span ref={firstNameRef} className="block">
              Celina
            </span>
            <span ref={lastNameRef} className="block sm:pl-[8%] lg:pl-[12%]">
              Basagoitia
            </span>
          </h2>
        </div>

        {/* Sub-label & Location Bar */}
        <div
          ref={metaBarRef}
          className="mt-10 md:mt-14 pt-6 border-t border-taupe/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-sans text-[11px] tracking-[0.24em] uppercase text-taupe"
        >
          <span>Principal &nbsp;/&nbsp; Interior Designer</span>
          <span>Miami, Florida</span>
        </div>

        {/* Asymmetric Editorial Statement + Refined Biography */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 mt-14 md:mt-20 items-start">
          <div className="lg:col-span-6">
            <p
              ref={statementRef}
              className="font-serif text-[26px] sm:text-[32px] lg:text-[36px] leading-[1.3] text-espresso max-w-xl"
            >
              Thoughtful residential design is measured by how effortlessly a space supports daily
              living—calm in proportion, honest in material, and personal in every detail.
            </p>
          </div>

          <div
            ref={bioColRef}
            className="lg:col-span-6 lg:pl-8 space-y-5 font-sans text-[15px] leading-[1.85] text-charcoal/80 max-w-xl"
          >
            <p>
              Celina Basagoitia leads CB Interior Design with a hands-on, client-centred approach
              to residential interiors—guiding each home from early spatial planning and finish
              selection through final installation.
            </p>
            <p>
              Working closely with homeowners, architects, and skilled trades, Celina brings
              attentive listening, budget awareness, and steady project coordination to every
              commission.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
