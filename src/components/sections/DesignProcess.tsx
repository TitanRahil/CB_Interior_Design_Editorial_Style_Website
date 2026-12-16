import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { PROCESS_STAGES } from '../../data/studio';
import { gsap, prefersReducedMotion, ScrollTrigger } from '../../lib/motion';
import { SectionHeader } from '../ui/SectionHeader';

export function DesignProcess() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const desktopLineFillRef = useRef<HTMLDivElement | null>(null);
  const mobileLineFillRef = useRef<HTMLDivElement | null>(null);
  const [scrollActiveIndex, setScrollActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const activeIndex = hoveredIndex !== null ? hoveredIndex : scrollActiveIndex;

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      if (prefersReducedMotion()) {
        setScrollActiveIndex(3);
        return;
      }

      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        const fill = desktopLineFillRef.current;
        if (!fill) return;

        gsap.set(fill, { scaleX: 0, transformOrigin: 'left center' });

        ScrollTrigger.create({
          trigger: section,
          start: 'top 68%',
          end: 'bottom 58%',
          scrub: true,
          onUpdate: (self) => {
            const p = self.progress;
            gsap.set(fill, { scaleX: p });
            const reached = p >= 0.85 ? 3 : p >= 0.55 ? 2 : p >= 0.25 ? 1 : 0;
            setScrollActiveIndex(reached);
          },
        });
      });

      mm.add('(max-width: 1023px)', () => {
        const fill = mobileLineFillRef.current;
        if (!fill) return;

        gsap.set(fill, { scaleY: 0, transformOrigin: 'top center' });

        ScrollTrigger.create({
          trigger: section,
          start: 'top 72%',
          end: 'bottom 60%',
          scrub: true,
          onUpdate: (self) => {
            const p = self.progress;
            gsap.set(fill, { scaleY: p });
            const reached = p >= 0.82 ? 3 : p >= 0.52 ? 2 : p >= 0.22 ? 1 : 0;
            setScrollActiveIndex(reached);
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="process"
      aria-label="Design Process"
      className="bg-espresso text-ivory px-6 sm:px-10 lg:px-16 py-28 md:py-40"
    >
      <div className="max-w-[1380px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16 md:mb-24">
          <div>
            <SectionHeader
              index="04"
              eyebrow="DESIGN PROCESS"
              title="From First Conversation to Final Detail."
              light
            />
          </div>

          <div>
            <p className="font-sans text-[14px] leading-[1.75] text-stone/80 max-w-md">
              A measured four-stage progression designed to keep creative decisions unhurried,
              budgets transparent, and installation seamless.
            </p>
          </div>
        </div>

        {/* Desktop Interactive Horizontal Timeline (lg+) */}
        <div className="hidden lg:block relative">
          {/* Base line + Scroll-driven fill line */}
          <div
            aria-hidden="true"
            className="absolute top-[64px] left-0 right-0 h-px bg-ivory/15"
          />
          <div
            ref={desktopLineFillRef}
            aria-hidden="true"
            className="absolute top-[64px] left-0 right-0 h-px bg-ivory/85 will-change-transform"
          />

          <div className="grid grid-cols-4 gap-10">
            {PROCESS_STAGES.map((stage, idx) => {
              const isLit = idx <= activeIndex;
              const isFocused = idx === activeIndex;

              return (
                <div key={stage.step}>
                  <button
                    type="button"
                    onClick={() => setHoveredIndex(idx)}
                    onMouseEnter={() => setHoveredIndex(idx)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    aria-pressed={isFocused}
                    className="group w-full text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-ivory/60"
                  >
                    <span
                      className={`block font-serif text-[44px] leading-none transition-colors duration-[400ms] mb-5 ${
                        isLit ? 'text-ivory' : 'text-taupe/45 group-hover:text-stone'
                      }`}
                    >
                      {stage.step}
                    </span>

                    <div className="relative flex items-center mb-8">
                      <span
                        aria-hidden="true"
                        className={`w-3 h-3 rounded-full border transition-all duration-[400ms] ${
                          isLit
                            ? 'bg-ivory border-ivory scale-125'
                            : 'bg-espresso border-ivory/40 group-hover:border-ivory'
                        }`}
                      />
                    </div>

                    <h3
                      className={`font-serif text-[27px] leading-snug mb-3 transition-colors duration-[400ms] ${
                        isLit ? 'text-ivory' : 'text-stone/55 group-hover:text-ivory'
                      }`}
                    >
                      {stage.title}
                    </h3>

                    <p
                      className={`font-sans text-[14px] leading-[1.8] transition-colors duration-[400ms] ${
                        isLit ? 'text-stone/95' : 'text-stone/50 group-hover:text-stone/80'
                      }`}
                    >
                      {stage.detail}
                    </p>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile & Tablet Vertical Interactive Timeline (< lg) */}
        <div className="lg:hidden relative pl-8 space-y-10">
          <div
            aria-hidden="true"
            className="absolute left-0 top-0 bottom-0 w-px bg-ivory/15"
          />
          <div
            ref={mobileLineFillRef}
            aria-hidden="true"
            className="absolute left-0 top-0 bottom-0 w-px bg-ivory/85 will-change-transform"
          />

          {PROCESS_STAGES.map((stage, idx) => {
            const isLit = idx <= activeIndex;
            const isFocused = idx === activeIndex;

            return (
              <div key={stage.step} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[37.5px] top-2.5 w-3 h-3 rounded-full border transition-colors duration-[400ms] ${
                    isLit ? 'bg-ivory border-ivory' : 'bg-espresso border-ivory/45'
                  }`}
                />

                <button
                  type="button"
                  onClick={() => setHoveredIndex(hoveredIndex === idx ? null : idx)}
                  aria-pressed={isFocused}
                  className="w-full text-left focus:outline-none"
                >
                  <span
                    className={`block font-serif text-[32px] leading-none mb-2 transition-colors duration-[400ms] ${
                      isLit ? 'text-ivory' : 'text-taupe/60'
                    }`}
                  >
                    {stage.step}
                  </span>
                  <h3
                    className={`font-serif text-[26px] leading-snug mb-2 transition-colors duration-[400ms] ${
                      isLit ? 'text-ivory' : 'text-stone/65'
                    }`}
                  >
                    {stage.title}
                  </h3>
                  <p
                    className={`font-sans text-[14px] leading-[1.8] max-w-xl transition-colors duration-[400ms] ${
                      isLit ? 'text-stone/95' : 'text-stone/55'
                    }`}
                  >
                    {stage.detail}
                  </p>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
