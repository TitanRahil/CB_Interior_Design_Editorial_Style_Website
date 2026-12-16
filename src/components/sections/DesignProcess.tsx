import { useState } from 'react';
import { PROCESS_STAGES } from '../../data/studio';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

export function DesignProcess() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="process"
      aria-label="Design Process"
      className="bg-espresso text-ivory px-6 sm:px-10 lg:px-16 py-28 md:py-40"
    >
      <div className="max-w-[1380px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16 md:mb-24">
          <Reveal>
            <SectionHeader
              index="04"
              eyebrow="DESIGN PROCESS"
              title="From First Conversation to Final Detail."
              light
            />
          </Reveal>

          <Reveal delayMs={80}>
            <p className="font-sans text-[14px] leading-[1.75] text-stone/80 max-w-md">
              A measured four-stage progression designed to keep creative decisions unhurried,
              budgets transparent, and installation seamless.
            </p>
          </Reveal>
        </div>

        {/* Desktop Interactive Horizontal Timeline (lg+) */}
        <div className="hidden lg:block relative">
          <div
            aria-hidden="true"
            className="absolute top-[64px] left-0 right-0 h-px bg-ivory/20"
          />

          <div className="grid grid-cols-4 gap-10">
            {PROCESS_STAGES.map((stage, idx) => {
              const isActive = idx === activeIndex;

              return (
                <Reveal key={stage.step} delayMs={idx * 70}>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    aria-pressed={isActive}
                    className="group w-full text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-ivory/60"
                  >
                    <span
                      className={`block font-serif text-[44px] leading-none transition-colors duration-300 mb-5 ${
                        isActive ? 'text-ivory' : 'text-taupe/60 group-hover:text-stone'
                      }`}
                    >
                      {stage.step}
                    </span>

                    <div className="relative flex items-center mb-8">
                      <span
                        aria-hidden="true"
                        className={`w-3 h-3 rounded-full border transition-all duration-300 ${
                          isActive
                            ? 'bg-ivory border-ivory scale-125'
                            : 'bg-espresso border-ivory/50 group-hover:border-ivory'
                        }`}
                      />
                    </div>

                    <h3
                      className={`font-serif text-[27px] leading-snug mb-3 transition-colors duration-300 ${
                        isActive ? 'text-ivory' : 'text-stone/75 group-hover:text-ivory'
                      }`}
                    >
                      {stage.title}
                    </h3>

                    <p
                      className={`font-sans text-[14px] leading-[1.8] transition-colors duration-300 ${
                        isActive ? 'text-stone/95' : 'text-stone/60 group-hover:text-stone/80'
                      }`}
                    >
                      {stage.detail}
                    </p>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Mobile & Tablet Vertical Interactive Timeline (< lg) */}
        <div className="lg:hidden relative pl-8 border-l border-ivory/20 space-y-10">
          {PROCESS_STAGES.map((stage, idx) => {
            const isActive = idx === activeIndex;

            return (
              <Reveal key={stage.step} delayMs={idx * 55} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[38.5px] top-2.5 w-3 h-3 rounded-full border transition-colors ${
                    isActive ? 'bg-ivory border-ivory' : 'bg-espresso border-ivory/60'
                  }`}
                />

                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isActive}
                  className="w-full text-left focus:outline-none"
                >
                  <span className="block font-serif text-[32px] leading-none text-taupe mb-2">
                    {stage.step}
                  </span>
                  <h3 className="font-serif text-[26px] text-ivory leading-snug mb-2">
                    {stage.title}
                  </h3>
                  <p className="font-sans text-[14px] leading-[1.8] text-stone/80 max-w-xl">
                    {stage.detail}
                  </p>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
