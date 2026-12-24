import React from 'react';
import {
  Award,
  FileText,
  GraduationCap,
  Medal,
  ShieldCheck,
  Sparkles,
  Star,
  Trophy,
} from 'lucide-react';
import { siteConfig } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';
import { Reveal } from './Reveal';

const achievementIcons = {
  GraduationCap,
  Trophy,
  ShieldCheck,
  Star,
  Award,
  FileText,
  Medal,
  Sparkles,
};

export function AchievementsSection() {
  return (
    <section id="achievements" className="section-cloud py-24 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="07 · Achievements & Recognitions"
            title="Honors & Academic Distinctions"
            description="Milestones earned across academic scholarship, national eligibility, student leadership, research, and technology innovation."
          />
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {siteConfig.achievements.map((item, idx) => {
            const Icon = achievementIcons[item.icon] || Award;
            return (
              <Reveal key={item.id} variant="scale-in" delay={idx * 65}>
                <article
                  className={`h-full navy-card navy-card-interactive rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden ${
                    item.featured ? 'border-[var(--steel-blue)]/65' : ''
                  }`}
                >
                  {item.featured && (
                    <div
                      className="absolute top-0 inset-x-0 h-[3px] bg-[var(--steel-blue)]"
                      aria-hidden="true"
                    />
                  )}

                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="w-11 h-11 rounded-xl bg-[var(--accent-soft)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--accent-deep)]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-ui text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-[var(--bg-primary)] text-[var(--accent-deep)] border border-[var(--border-subtle)] font-medium">
                        {item.category}
                      </span>
                    </div>

                    <h3 className="font-display text-base sm:text-[1.05rem] font-bold text-[var(--text-primary)] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-description mt-2.5 text-xs sm:text-sm text-[var(--text-secondary)]">
                      {item.detail}
                    </p>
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
