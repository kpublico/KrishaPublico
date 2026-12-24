import React from 'react';
import { Calendar, GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { siteConfig } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';
import { Reveal } from './Reveal';

export function EducationSection() {
  return (
    <section id="education" className="section-cloud py-24 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="02 · Education"
            title="Academic Foundation"
            description="Continuous scholarly growth in Information Technology, programming, and applied computing research."
          />
        </Reveal>

        <div className="relative pl-6 sm:pl-10 space-y-8 max-w-4xl">
          {/* Vertical Timeline Rail — Silver Mist & Steel Blue */}
          <div
            className="absolute left-2 sm:left-3.5 top-3 bottom-3 w-[1.5px] bg-[var(--silver-mist)]"
            aria-hidden="true"
          />

          {siteConfig.education.map((edu, index) => (
            <Reveal key={edu.id} delay={index * 110}>
              <article className="relative navy-card navy-card-interactive rounded-3xl p-6 sm:p-8">
                {/* Timeline Node */}
                <span
                  className={`absolute -left-[1.82rem] sm:-left-[2.58rem] top-8 w-3.5 h-3.5 rounded-full border-2 border-[var(--bg-primary)] ${
                    edu.isCurrent
                      ? 'bg-[var(--steel-blue)] shadow-[0_0_0_4px_rgba(143,168,195,0.3)]'
                      : 'bg-[var(--deep-slate)] shadow-[0_0_0_3px_rgba(199,208,218,0.5)]'
                  }`}
                  aria-hidden="true"
                />

                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="inline-flex items-center gap-2 text-xs font-ui uppercase tracking-wider text-[var(--accent-deep)] font-semibold">
                      <GraduationCap className="w-4 h-4 text-[var(--steel-blue)]" />
                      <span>{edu.status}</span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                      {edu.degree}
                    </h3>
                    {edu.major && (
                      <p className="text-sm sm:text-base font-medium text-[var(--accent-deep)]">
                        {edu.major}
                      </p>
                    )}
                  </div>

                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-ui font-medium bg-[var(--accent-soft)] text-[var(--text-primary)] border border-[var(--border-subtle)]">
                    <Calendar className="w-3.5 h-3.5 text-[var(--accent-deep)]" />
                    {edu.period}
                  </span>
                </div>

                <div className="mt-3 flex items-center gap-2 text-sm text-[var(--text-secondary)]">
                  <MapPin className="w-4 h-4 text-[var(--steel-blue)] shrink-0" />
                  <span className="font-medium">{edu.institution}</span>
                </div>

                <p className="text-description mt-4 text-sm sm:text-[15px] text-[var(--text-secondary)]">
                  {edu.summary}
                </p>

                {edu.highlights && edu.highlights.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {edu.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium bg-[var(--bg-primary)] text-[var(--text-primary)] border border-[var(--border-subtle)]"
                      >
                        <Sparkles className="w-3 h-3 text-[var(--steel-blue)]" />
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
