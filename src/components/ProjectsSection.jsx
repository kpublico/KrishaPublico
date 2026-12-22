import React from 'react';
import { ArrowUpRight, Layers, PlayCircle, Image as ImageIcon } from 'lucide-react';
import { siteConfig } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';
import { Reveal } from './Reveal';
import { useParallax } from '../hooks/useParallax';

function ProjectCard({ project, idx, onSelectProject }) {
  const imgParallaxRef = useParallax(-0.05, 16);

  return (
    <Reveal variant="scale-in" delay={idx * 130}>
      <article className="group h-full navy-card navy-card-interactive rounded-3xl overflow-hidden flex flex-col">
        {/* Project Visual Preview with subtle parallax */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#101C2C] border-b border-[var(--border-subtle)]">
          <div ref={imgParallaxRef} className="w-full h-full will-change-transform">
            <img
              src={project.coverImage}
              alt={`${project.name} — ${project.category} preview`}
              loading="lazy"
              className="w-full h-full object-cover scale-105 transition-transform duration-700 ease-out group-hover:scale-110"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#101C2C]/80 via-transparent to-transparent pointer-events-none" />

          <div className="absolute top-4 left-4 flex items-center gap-2">
            <span className="px-3 py-1 rounded-full text-[11px] font-ui uppercase tracking-wider bg-[#F4F6F8] text-[#101C2C] border border-[#C7D0DA] transition-transform duration-300 group-hover:-translate-y-0.5">
              {project.code}
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-ui font-medium bg-[#1C3048]/92 text-[#F4F6F8] border border-[#8FA8C3]/40">
              {project.category}
            </span>
          </div>

          <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-2 text-[11px] font-ui text-[#F4F6F8]">
            <span className="inline-flex items-center gap-1.5">
              <ImageIcon className="w-3.5 h-3.5 text-[#8FA8C3]" />
              Screenshots &amp; Demo Ready
            </span>
            <span className="inline-flex items-center gap-1 text-[#F4F6F8]">
              <PlayCircle className="w-3.5 h-3.5 text-[#8FA8C3]" />
              Details Modal
            </span>
          </div>
        </div>

        {/* Project Body */}
        <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <h3 className="font-display text-2xl sm:text-[1.7rem] font-bold text-[var(--text-primary)] group-hover:text-[var(--deep-slate)] dark:group-hover:text-[var(--steel-blue)] transition-all duration-300 group-hover:translate-x-0.5">
              {project.name}
            </h3>
            <p className="text-xs sm:text-sm font-medium text-[var(--accent-deep)] leading-snug">
              {project.fullTitle}
            </p>
            <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--text-secondary)]">
              {project.shortDescription}
            </p>
          </div>

          <div className="space-y-5 pt-2">
            {/* Tech Stack */}
            <div>
              <div className="flex items-center gap-1.5 text-[11px] font-ui uppercase tracking-wider text-[var(--text-muted)] mb-2.5">
                <Layers className="w-3.5 h-3.5 text-[var(--steel-blue)]" />
                <span>Technology Stack</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-lg text-xs font-ui font-medium bg-[var(--accent-soft)] text-[var(--text-primary)] border border-[var(--border-subtle)] transition-colors duration-200 group-hover:border-[var(--steel-blue)]/60"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Button */}
            <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
              <span className="text-xs text-[var(--text-muted)] line-clamp-1">
                {project.impactContext}
              </span>
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="group/btn shrink-0 btn-steel inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer"
              >
                <span>View Project Details</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </button>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function ProjectsSection({ onSelectProject }) {
  return (
    <section
      id="projects"
      className="section-elevated py-24 lg:py-28 relative border-y border-[var(--border-subtle)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="05 · Featured Projects"
          title="Purpose-Built Digital Systems"
          description="Selected software platforms developed to address agricultural livelihood challenges and environmental resource stewardship."
        />

        <div className="grid lg:grid-cols-2 gap-8">
          {siteConfig.projects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              idx={idx}
              onSelectProject={onSelectProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
