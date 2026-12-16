import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

interface ServiceRow {
  number: string;
  title: string;
  description: string;
}

const SERVICE_ROWS: ServiceRow[] = [
  {
    number: '01',
    title: 'Full-Service Interior Design',
    description:
      'Comprehensive residential design guiding new builds, renovations, and whole-home transformations from spatial concepts and custom millwork through final placement.',
  },
  {
    number: '02',
    title: 'Furnishing & Material Curation',
    description:
      'Thoughtful specification of furnishings, upholstery, natural stone, timber finishes, window treatments, and lighting layered for warmth, proportion, and daily comfort.',
  },
  {
    number: '03',
    title: 'Project Coordination',
    description:
      'Disciplined budgeting, purchasing, vendor scheduling, and installation supervision—working closely with architects, contractors, and trades so every detail arrives as intended.',
  },
];

export function Services() {
  return (
    <section
      id="services"
      aria-label="Services"
      className="bg-ivory text-charcoal px-6 sm:px-10 lg:px-16 py-28 md:py-40 border-t border-taupe/25"
    >
      <div className="max-w-[1380px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-20">
          <Reveal>
            <SectionHeader
              index="03"
              eyebrow="SERVICES"
              title="Tailored Scope, Grounded Execution."
            />
          </Reveal>
          <Reveal delayMs={80}>
            <p className="font-sans text-[14px] leading-[1.75] text-charcoal/75 max-w-sm">
              Three core disciplines structured around residential architecture, materiality, and
              calm project stewardship.
            </p>
          </Reveal>
        </div>

        <div className="border-t border-taupe/40 divide-y divide-taupe/40">
          {SERVICE_ROWS.map((service, idx) => (
            <Reveal key={service.number} delayMs={idx * 70}>
              <a
                href="#contact"
                className="group block py-10 md:py-14 transition-colors"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-baseline">
                  {/* Oversized Restrained Index */}
                  <div className="lg:col-span-2 flex items-baseline justify-between lg:block">
                    <span className="font-serif text-[44px] sm:text-[56px] leading-none text-taupe/55 group-hover:text-espresso transition-colors duration-500">
                      {service.number}
                    </span>
                    <ArrowUpRight
                      className="lg:hidden w-5 h-5 stroke-[1.25] text-espresso/60 group-hover:text-espresso transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>

                  {/* Large Serif Title with Animated Underline */}
                  <div className="lg:col-span-5">
                    <h3 className="inline-block font-serif text-[32px] sm:text-[42px] lg:text-[46px] leading-[1.1] text-espresso">
                      <span>{service.title}</span>
                      <span
                        aria-hidden="true"
                        className="block h-px w-0 bg-espresso transition-all duration-500 ease-out group-hover:w-full mt-2"
                      />
                    </h3>
                  </div>

                  {/* Concise Description + Directional Arrow */}
                  <div className="lg:col-span-5 flex items-start justify-between gap-8">
                    <p className="font-sans text-[14.5px] leading-[1.8] text-charcoal/75 group-hover:text-charcoal transition-colors max-w-md">
                      {service.description}
                    </p>
                    <ArrowUpRight
                      className="hidden lg:block w-5 h-5 stroke-[1.25] text-taupe group-hover:text-espresso shrink-0 mt-1.5 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
