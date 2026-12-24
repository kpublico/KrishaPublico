import React from 'react';
import { Briefcase, CheckCircle2, Users } from 'lucide-react';
import { siteConfig } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';
import { Reveal } from './Reveal';

export function ExperienceSection() {
  return (
    <section id="experience" className="section-elevated py-24 lg:py-28 relative border-y border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="03 · Experience"
            title="Teaching & Leadership"
            description="Mentoring emerging IT professionals in the classroom while championing collaborative campus leadership."
          />
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-7">
          {siteConfig.experience.map((exp, idx) => {
            const Icon = exp.id === 'faculty' ? Briefcase : Users;
            return (
              <Reveal key={exp.id} delay={idx * 100}>
                <article className="h-full navy-card navy-card-interactive rounded-3xl p-7 sm:p-8 flex flex-col justify-between relative overflow-hidden">
                  <div
                    className="absolute top-0 inset-x-0 h-[3px] bg-[var(--steel-blue)]"
                    aria-hidden="true"
                  />

                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                      <div className="w-12 h-12 rounded-2xl bg-[var(--accent-soft)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--accent-deep)]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="px-3 py-1 rounded-full text-xs font-ui uppercase tracking-wider bg-[var(--accent-soft)] text-[var(--accent-deep)] border border-[var(--border-subtle)] font-medium">
                        {exp.badge}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-base font-medium text-[var(--accent-deep)]">
                      {exp.organization}
                    </p>
                    <p className="mt-1 text-sm text-[var(--text-muted)] font-ui">
                      {exp.institution} · {exp.period}
                    </p>

                    <div className="mt-6 pt-6 border-t border-[var(--border-subtle)]">
                      <p className="font-ui text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)] mb-4">
                        {exp.id === 'faculty' ? 'Key Responsibilities' : 'Leadership Highlights'}
                      </p>
                      <ul className="space-y-3">
                        {exp.responsibilities.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-sm sm:text-[15px] leading-relaxed text-[var(--text-secondary)]"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[var(--steel-blue)] shrink-0 mt-1" />
                            <span className="text-description">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
