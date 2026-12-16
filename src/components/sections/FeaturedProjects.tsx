import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight } from 'lucide-react';
import { FEATURED_PROJECTS, type ProjectItem } from '../../data/projects';
import { gsap, MOTION_TOKENS, prefersReducedMotion } from '../../lib/motion';
import { SectionHeader } from '../ui/SectionHeader';

interface FeaturedProjectsProps {
  onSelectProject: (slug: string) => void;
}

function ProjectCard({
  project,
  onSelectProject,
  delay = 0,
}: {
  project: ProjectItem;
  onSelectProject: (slug: string) => void;
  delay?: number;
}) {
  const { coverPhoto } = project;

  return (
    <article className="group" data-project-card data-delay={delay}>
      <a
        href={`/projects/${project.slug}`}
        onClick={(e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
          e.preventDefault();
          onSelectProject(project.slug);
        }}
        aria-label={`View ${project.title} project`}
        data-project-media-clip
        className="block overflow-hidden bg-stone"
      >
        <div
          data-project-parallax
          className="w-full h-full will-change-transform"
        >
          <img
            src={coverPhoto.src}
            alt={coverPhoto.alt}
            width={coverPhoto.width}
            height={coverPhoto.height}
            loading="lazy"
            decoding="async"
            style={{ aspectRatio: `${coverPhoto.width} / ${coverPhoto.height}` }}
            className="w-full h-auto object-cover transition-transform duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
          />
        </div>
      </a>

      <div className="mt-5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
        <div>
          <p className="font-sans text-[10px] tracking-[0.24em] uppercase text-taupe mb-1">
            {project.id} &nbsp;/&nbsp; {project.category}
          </p>
          <h3 className="font-serif text-[26px] sm:text-[30px] text-espresso leading-tight">
            <a
              href={`/projects/${project.slug}`}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                onSelectProject(project.slug);
              }}
              className="hover:text-charcoal/75 transition-colors"
            >
              {project.title}
            </a>
          </h3>
          <p className="font-sans text-[11px] tracking-[0.22em] uppercase text-charcoal/65 mt-1">
            {project.location}
          </p>
        </div>

        <a
          href={`/projects/${project.slug}`}
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
            e.preventDefault();
            onSelectProject(project.slug);
          }}
          className="inline-flex items-center gap-1.5 font-sans text-[11px] font-medium tracking-[0.18em] uppercase text-espresso hover:text-charcoal/70 transition-colors shrink-0 pt-1 sm:pt-0"
        >
          <span>View Project</span>
          <ArrowUpRight
            className="w-3.5 h-3.5 stroke-[1.5] transition-transform duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover:-translate-y-1"
            aria-hidden="true"
          />
        </a>
      </div>

      <p className="font-sans text-[14px] leading-[1.7] text-charcoal/75 mt-3 max-w-xl">
        {project.shortSummary}
      </p>
    </article>
  );
}

export function FeaturedProjects({ onSelectProject }: FeaturedProjectsProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [pinecrest, blueDiamond, brickell, raleigh] = FEATURED_PROJECTS;

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const cards = Array.from(section.querySelectorAll<HTMLElement>('[data-project-card]'));

      if (prefersReducedMotion()) {
        cards.forEach((card) => {
          gsap.from(card, {
            opacity: 0,
            duration: 0.35,
            ease: 'power1.out',
            clearProps: 'opacity',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              once: true,
            },
          });
        });
        return;
      }

      const mm = gsap.matchMedia();

      const setupCards = (enableParallax: boolean) => {
        cards.forEach((card) => {
          const clipEl = card.querySelector<HTMLElement>('[data-project-media-clip]');
          const parallaxEl = card.querySelector<HTMLElement>('[data-project-parallax]');
          const imgEl = card.querySelector<HTMLImageElement>('img');
          const delay = Number(card.dataset.delay || '0');

          if (clipEl && imgEl) {
            gsap.fromTo(
              clipEl,
              { clipPath: 'inset(100% 0% 0% 0%)' },
              {
                clipPath: 'inset(0% 0% 0% 0%)',
                duration: MOTION_TOKENS.imageDuration,
                delay,
                ease: MOTION_TOKENS.easeOut,
                clearProps: 'clip-path',
                scrollTrigger: {
                  trigger: card,
                  start: 'top 85%',
                  once: true,
                },
              }
            );

            // Base scale-in (1.08 -> 1) on the clip/image container; parallax wrapper holds safe overscale on desktop
            gsap.fromTo(
              imgEl,
              { scale: 1.08 },
              {
                scale: 1,
                duration: MOTION_TOKENS.imageDuration,
                delay,
                ease: MOTION_TOKENS.easeOut,
                clearProps: 'transform',
                scrollTrigger: {
                  trigger: card,
                  start: 'top 85%',
                  once: true,
                },
              }
            );
          }

          if (enableParallax && parallaxEl) {
            gsap.fromTo(
              parallaxEl,
              { scale: 1.1, yPercent: -4 },
              {
                scale: 1.1,
                yPercent: 4,
                ease: 'none',
                scrollTrigger: {
                  trigger: card,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: true,
                },
              }
            );
          }
        });
      };

      mm.add('(min-width: 768px)', () => setupCards(true));
      mm.add('(max-width: 767px)', () => setupCards(false));
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="projects"
      aria-label="Featured Projects"
      className="bg-stone/40 text-charcoal px-6 sm:px-10 lg:px-16 py-24 md:py-32 border-t border-taupe/25"
    >
      <div className="max-w-[1320px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-20">
          <div>
            <SectionHeader
              index="02"
              eyebrow="SELECTED WORKS"
              title="Featured Residences"
            />
          </div>

          <div>
            <p className="font-sans text-[13.5px] leading-[1.7] text-charcoal/75 max-w-sm">
              Selected residential projects across Miami and North Carolina, presented in their
              original photography and proportions.
            </p>
          </div>
        </div>

        {/* Project 01 — Pinecrest (Landscape 3:2 Lead Showcase) */}
        <div className="mb-16 md:mb-24">
          <ProjectCard project={pinecrest} onSelectProject={onSelectProject} />
        </div>

        {/* Projects 02 & 03 — Blue Diamond & 1865 Brickell Place (Paired Portrait Showcases; 0.15s stagger on right) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 mb-16 md:mb-24 items-start">
          <div>
            <ProjectCard project={blueDiamond} onSelectProject={onSelectProject} delay={0} />
          </div>
          <div className="md:mt-16">
            <ProjectCard project={brickell} onSelectProject={onSelectProject} delay={0.15} />
          </div>
        </div>

        {/* Project 04 — Raleigh North Carolina Residence (Landscape 3:2 Closing Showcase) */}
        <div>
          <div className="lg:max-w-[82%] lg:ml-auto">
            <ProjectCard project={raleigh} onSelectProject={onSelectProject} />
          </div>
        </div>
      </div>
    </section>
  );
}
