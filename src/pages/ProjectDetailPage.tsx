import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { FEATURED_PROJECTS, type ProjectItem, type ProjectPhoto } from '../data/projects';
import { Reveal } from '../components/ui/Reveal';

interface ProjectDetailPageProps {
  project: ProjectItem;
  onNavigateHome: (hash?: string) => void;
  onNavigateProject: (slug: string) => void;
}

function GalleryFigure({
  photo,
  priority = false,
}: {
  photo: ProjectPhoto;
  priority?: boolean;
}) {
  const isLandscape = photo.orientation === 'landscape';

  return (
    <figure
      className={`overflow-hidden bg-stone ${
        isLandscape ? 'md:col-span-2' : 'md:col-span-1'
      }`}
    >
      <img
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
        className="w-full h-auto object-cover transition-transform duration-700 hover:scale-[1.015]"
      />
    </figure>
  );
}

export function ProjectDetailPage({
  project,
  onNavigateHome,
  onNavigateProject,
}: ProjectDetailPageProps) {
  const currentIndex = FEATURED_PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject =
    FEATURED_PROJECTS[(currentIndex + 1) % FEATURED_PROJECTS.length];

  return (
    <article className="bg-ivory text-charcoal pt-28 md:pt-36 pb-24 md:pb-32">
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Back Navigation */}
        <div className="mb-10 md:mb-14">
          <a
            href="/#projects"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome('#projects');
            }}
            className="inline-flex items-center gap-2 font-sans text-[11px] font-medium tracking-[0.22em] uppercase text-taupe hover:text-espresso transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 stroke-[1.5]" aria-hidden="true" />
            <span>Back to Selected Works</span>
          </a>
        </div>

        {/* Project Header & Verified Description */}
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 pb-14 md:pb-20 border-b border-taupe/30">
          <div className="lg:col-span-6">
            <p className="font-sans text-[10px] md:text-[11px] font-medium tracking-[0.28em] uppercase text-taupe mb-4">
              {project.id} &nbsp;/&nbsp; {project.category}
            </p>
            <h1 className="font-serif font-normal text-[38px] sm:text-[48px] lg:text-[58px] leading-[1.06] tracking-[-0.01em] text-espresso">
              {project.title}
            </h1>
            <p className="font-sans text-[12px] tracking-[0.24em] uppercase text-charcoal/70 mt-4">
              {project.location}
            </p>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <p className="font-serif text-[21px] sm:text-[24px] leading-[1.48] text-espresso">
              {project.fullDescription}
            </p>

            <div className="pt-4 border-t border-taupe/25">
              <p className="font-sans text-[10px] tracking-[0.26em] uppercase text-taupe mb-3">
                Verified Scope Highlights
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="font-sans text-[13.5px] leading-[1.6] text-charcoal/80 flex items-start gap-2.5"
                  >
                    <span
                      className="block w-2.5 h-px bg-taupe shrink-0 mt-2.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </header>

        {/* Project Gallery — Preserving Natural Portrait & Landscape Proportions */}
        <section
          aria-label={`${project.title} Gallery`}
          className="py-14 md:py-20"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 items-start">
            {project.gallery.map((photo, index) => (
              <Reveal
                key={photo.src}
                delayMs={index * 60}
                className={photo.orientation === 'landscape' ? 'md:col-span-2' : ''}
              >
                <GalleryFigure photo={photo} priority={index === 0} />
              </Reveal>
            ))}
          </div>
        </section>

        {/* Consultation & Next Project Footer Bar */}
        <footer className="pt-12 md:pt-16 border-t border-taupe/35 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <p className="font-sans text-[10px] tracking-[0.26em] uppercase text-taupe mb-2">
              Next Residence
            </p>
            <a
              href={`/projects/${nextProject.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigateProject(nextProject.slug);
              }}
              className="group inline-flex items-center gap-3 font-serif text-[28px] sm:text-[34px] text-espresso hover:text-charcoal/75 transition-colors"
            >
              <span>{nextProject.title}</span>
              <ArrowRight
                className="w-5 h-5 stroke-[1.5] transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>

          <a
            href="/#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome('#contact');
            }}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-espresso text-ivory hover:bg-charcoal transition-colors px-7 py-3.5 font-sans text-[11px] font-medium tracking-[0.2em] uppercase self-start md:self-auto"
          >
            <span>Book a Consultation</span>
            <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.5]" aria-hidden="true" />
          </a>
        </footer>
      </div>
    </article>
  );
}
