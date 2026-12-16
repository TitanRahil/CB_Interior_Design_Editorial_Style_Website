import { ArrowUpRight } from 'lucide-react';
import { FEATURED_PROJECTS, type ProjectItem } from '../../data/projects';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

interface FeaturedProjectsProps {
  onSelectProject: (slug: string) => void;
}

function ProjectCard({
  project,
  onSelectProject,
}: {
  project: ProjectItem;
  onSelectProject: (slug: string) => void;
}) {
  const { coverPhoto } = project;

  return (
    <article className="group">
      <a
        href={`/projects/${project.slug}`}
        onClick={(e) => {
          e.preventDefault();
          onSelectProject(project.slug);
        }}
        aria-label={`View ${project.title} project`}
        className="block overflow-hidden bg-stone"
      >
        <img
          src={coverPhoto.src}
          alt={coverPhoto.alt}
          width={coverPhoto.width}
          height={coverPhoto.height}
          loading="lazy"
          decoding="async"
          style={{ aspectRatio: `${coverPhoto.width} / ${coverPhoto.height}` }}
          className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
        />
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
            e.preventDefault();
            onSelectProject(project.slug);
          }}
          className="inline-flex items-center gap-1.5 font-sans text-[11px] font-medium tracking-[0.18em] uppercase text-espresso hover:text-charcoal/70 transition-colors shrink-0 pt-1 sm:pt-0"
        >
          <span>View Project</span>
          <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.5]" aria-hidden="true" />
        </a>
      </div>

      <p className="font-sans text-[14px] leading-[1.7] text-charcoal/75 mt-3 max-w-xl">
        {project.shortSummary}
      </p>
    </article>
  );
}

export function FeaturedProjects({ onSelectProject }: FeaturedProjectsProps) {
  const [pinecrest, blueDiamond, brickell, raleigh] = FEATURED_PROJECTS;

  return (
    <section
      id="projects"
      aria-label="Featured Projects"
      className="bg-stone/40 text-charcoal px-6 sm:px-10 lg:px-16 py-24 md:py-32 border-t border-taupe/25"
    >
      <div className="max-w-[1320px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-20">
          <Reveal>
            <SectionHeader
              index="02"
              eyebrow="SELECTED WORKS"
              title="Featured Residences"
            />
          </Reveal>

          <Reveal delayMs={80}>
            <p className="font-sans text-[13.5px] leading-[1.7] text-charcoal/75 max-w-sm">
              Selected residential projects across Miami and North Carolina, presented in their
              original photography and proportions.
            </p>
          </Reveal>
        </div>

        {/* Project 01 — Pinecrest (Landscape 3:2 Lead Showcase) */}
        <Reveal className="mb-16 md:mb-24">
          <ProjectCard project={pinecrest} onSelectProject={onSelectProject} />
        </Reveal>

        {/* Projects 02 & 03 — Blue Diamond & 1865 Brickell Place (Paired Portrait Showcases) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 mb-16 md:mb-24 items-start">
          <Reveal>
            <ProjectCard project={blueDiamond} onSelectProject={onSelectProject} />
          </Reveal>
          <Reveal delayMs={100} className="md:mt-16">
            <ProjectCard project={brickell} onSelectProject={onSelectProject} />
          </Reveal>
        </div>

        {/* Project 04 — Raleigh North Carolina Residence (Landscape 3:2 Closing Showcase) */}
        <Reveal>
          <div className="lg:max-w-[82%] lg:ml-auto">
            <ProjectCard project={raleigh} onSelectProject={onSelectProject} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
