import { Reveal } from '../ui/Reveal';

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
  return (
    <section
      id="studio"
      aria-label="Architectural Philosophy"
      className="bg-ivory text-charcoal px-6 sm:px-10 lg:px-16 py-28 md:py-40 border-t border-stone"
    >
      <div className="max-w-[1380px] mx-auto">
        {/* Magazine Opening Spread Header */}
        <Reveal className="pb-12 md:pb-16 border-b border-taupe/35">
          <p className="font-sans text-[10px] md:text-[11px] font-medium tracking-[0.28em] uppercase text-taupe mb-6">
            01 &nbsp;/&nbsp; ARCHITECTURAL PHILOSOPHY
          </p>
          <h2 className="font-serif font-normal text-[42px] sm:text-[58px] lg:text-[76px] leading-[1.02] tracking-[-0.015em] text-espresso max-w-4xl">
            A Different Perspective on Living.
          </h2>
        </Reveal>

        {/* Offset Editorial Statement & Introductory Paragraph */}
        <Reveal delayMs={90} className="py-14 md:py-20 lg:pl-[22%]">
          <p className="font-serif text-[26px] sm:text-[34px] lg:text-[40px] leading-[1.28] text-espresso max-w-3xl">
            Interiors shaped with restraint, natural warmth, and an unwavering respect for how you
            move through your home.
          </p>
          <p className="font-sans text-[15px] leading-[1.85] text-charcoal/80 max-w-xl mt-7">
            CB Interior Design is a Miami residential studio led by Celina Basagoitia. Rather than
            imposing a repeatable template, every project begins with a quiet study of how a home is
            actually lived in—balancing natural light, tactile materials, and architectural
            proportion.
          </p>
        </Reveal>

        {/* Three Numbered Principles with Fine Dividers */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-taupe/35">
          {STUDIO_PILLARS.map((pillar, idx) => (
            <Reveal
              key={pillar.number}
              delayMs={idx * 70}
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
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
