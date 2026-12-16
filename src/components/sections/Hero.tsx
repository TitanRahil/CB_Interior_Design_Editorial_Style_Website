import { ArrowDown, ArrowRight } from 'lucide-react';

export function Hero() {
  return (
    <section
      id="top"
      aria-label="CB Interior Design Hero"
      className="relative w-full h-[100svh] min-h-[680px] max-h-[1120px] overflow-hidden bg-espresso text-ivory flex flex-col justify-between"
    >
      {/* Responsive Temporary Placeholder Architectural Photography */}
      <picture className="absolute inset-0 w-full h-full">
        <source
          media="(min-width: 768px)"
          srcSet="/images/placeholders/hero-desktop-placeholder.jpg"
        />
        <img
          src="/images/placeholders/hero-mobile-placeholder.jpg"
          alt="Luxury cantilevered limestone and timber Miami residence at sunset twilight with illuminated interior living spaces and pool reflection"
          fetchPriority="high"
          decoding="sync"
          className="w-full h-full object-cover object-center"
        />
      </picture>

      {/* Subtle architectural contrast scrim for legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-black/30 pointer-events-none"
      />

      {/* Top Spacer for Fixed Header */}
      <div className="relative z-10 h-20 md:h-24 shrink-0" aria-hidden="true" />

      {/* Center Editorial Lockup */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center my-auto">
        <p className="animate-hero-fade font-sans text-[10px] md:text-[11px] font-medium tracking-[0.32em] md:tracking-[0.34em] uppercase text-ivory/90 mb-4 md:mb-5">
          INTERIOR DESIGN STUDIO
        </p>

        {/* Desktop & Tablet 2-line H1; Mobile 3-line H1 matching reference */}
        <h1 className="animate-hero-fade-delay-1 font-serif font-normal text-white text-[42px] min-[390px]:text-[46px] md:text-[62px] lg:text-[74px] xl:text-[82px] leading-[1.06] md:leading-[1.03] tracking-[-0.01em]">
          <span className="block">Spaces Designed</span>
          <span className="hidden md:block">Around the Way You Live.</span>
          <span className="block md:hidden">Around the Way</span>
          <span className="block md:hidden">You Live.</span>
        </h1>

        <p className="animate-hero-fade-delay-2 font-sans font-light text-[13.5px] md:text-[16px] lg:text-[17px] leading-[1.6] text-ivory/90 max-w-[330px] md:max-w-[590px] mx-auto mt-5 md:mt-6">
          Thoughtfully designed interiors, shaped around your lifestyle, your vision and the details
          that make a space feel like home.
        </p>

        {/* CTAs: Side-by-side on Desktop/Tablet, Stacked on Mobile */}
        <div className="animate-hero-fade-delay-3 mt-7 md:mt-9 flex flex-col md:flex-row items-center justify-center gap-3 md:gap-4 max-w-[260px] md:max-w-none mx-auto">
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
      <div className="relative z-10 w-full px-4 sm:px-10 lg:px-14 pb-5 md:pb-7">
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
