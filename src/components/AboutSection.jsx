import React from 'react';
import { BookOpen, Briefcase, Cpu, Compass } from 'lucide-react';
import { siteConfig } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';
import { Reveal } from './Reveal';

const pillarIcons = {
  education: BookOpen,
  professional: Briefcase,
  interests: Cpu,
  personal: Compass,
};

export function AboutSection() {
  return (
    <section id="about" className="section-elevated py-24 lg:py-28 relative border-y border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="01 · About Me"
            title="Bridging Software Engineering, Research & Education"
            description="Combining hands-on systems development with academic rigor and community-focused technology."
          />
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Editorial Bio Card */}
          <Reveal className="lg:col-span-5" delay={60}>
            <div className="navy-card rounded-3xl p-7 sm:p-8 space-y-6 relative overflow-hidden">
              <div className="flex items-center justify-between">
                <span className="font-display text-2xl font-extrabold tracking-tight text-[var(--text-primary)]">
                  KAP<span className="text-[var(--steel-blue)]">.</span>
                </span>
                <span className="px-3 py-1 rounded-full text-[11px] font-ui uppercase tracking-wider bg-[var(--accent-soft)] text-[var(--accent-deep)] border border-[var(--border-subtle)]">
                  Personal Profile
                </span>
              </div>

              <div className="space-y-4 text-[15.5px] text-[var(--text-secondary)]">
                {siteConfig.about.paragraphs.map((paragraph, index) => (
                  <p key={index} className="about-description">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="pt-5 border-t border-[var(--border-subtle)] grid grid-cols-2 gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    Current Focus
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                    Teaching · MSIT · Full-Stack
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    Academic Home
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                    CICS · CSU Aparri
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Four Structured Identity Pillars */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
            {siteConfig.about.highlights.map((item, idx) => {
              const Icon = pillarIcons[item.id] || Compass;
              return (
                <Reveal key={item.id} delay={100 + idx * 70}>
                  <article className="h-full navy-card navy-card-interactive rounded-2xl p-6 flex flex-col">
                    <div className="w-11 h-11 rounded-xl bg-[var(--accent-soft)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--accent-deep)] mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-ui text-[11px] uppercase tracking-[0.16em] text-[var(--accent-deep)] font-semibold">
                      {item.eyebrow}
                    </span>
                    <h3 className="mt-1.5 font-display text-lg font-bold text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="about-description mt-2.5 text-sm text-[var(--text-secondary)]">
                      {item.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
