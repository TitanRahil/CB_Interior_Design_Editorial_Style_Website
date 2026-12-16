import { Reveal } from '../ui/Reveal';

export function AboutCelina() {
  return (
    <section
      id="about"
      aria-label="About Celina Basagoitia"
      className="bg-stone/55 text-charcoal px-6 sm:px-10 lg:px-16 py-28 md:py-40 border-t border-taupe/25"
    >
      <div className="max-w-[1380px] mx-auto">
        <Reveal>
          <p className="font-sans text-[10px] md:text-[11px] font-medium tracking-[0.28em] uppercase text-taupe mb-6">
            05 &nbsp;/&nbsp; PRINCIPAL
          </p>

          {/* Monumental Typographic Treatment */}
          <h2 className="font-serif font-normal uppercase text-[42px] sm:text-[66px] lg:text-[88px] xl:text-[104px] leading-[0.95] tracking-[-0.02em] text-espresso">
            Celina
            <span className="block sm:pl-[8%] lg:pl-[12%]">Basagoitia</span>
          </h2>
        </Reveal>

        {/* Sub-label & Location Bar */}
        <Reveal
          delayMs={70}
          className="mt-10 md:mt-14 pt-6 border-t border-taupe/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-sans text-[11px] tracking-[0.24em] uppercase text-taupe"
        >
          <span>Principal &nbsp;/&nbsp; Interior Designer</span>
          <span>Miami, Florida</span>
        </Reveal>

        {/* Asymmetric Editorial Statement + Refined Biography */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 mt-14 md:mt-20 items-start">
          <Reveal delayMs={100} className="lg:col-span-6">
            <p className="font-serif text-[26px] sm:text-[32px] lg:text-[36px] leading-[1.3] text-espresso max-w-xl">
              Thoughtful residential design is measured by how effortlessly a space supports daily
              living—calm in proportion, honest in material, and personal in every detail.
            </p>
          </Reveal>

          <Reveal delayMs={140} className="lg:col-span-6 lg:pl-8 space-y-5 font-sans text-[15px] leading-[1.85] text-charcoal/80 max-w-xl">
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
          </Reveal>
        </div>
      </div>
    </section>
  );
}
