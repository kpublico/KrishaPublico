import React, { useMemo } from 'react';
import { BookOpen, Briefcase, Cake, Calendar, Compass, Cpu, MapPin, User } from 'lucide-react';
import { siteConfig } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';
import { Reveal } from './Reveal';

const pillarIcons = {
  education: BookOpen,
  professional: Briefcase,
  interests: Cpu,
  personal: Compass,
};

function calculateAge(isoDate) {
  if (!isoDate) return '';
  const [y, m, d] = isoDate.split('-').map(Number);
  const today = new Date();
  let age = today.getFullYear() - y;
  const monthDiff = today.getMonth() + 1 - m;
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < d)) {
    age -= 1;
  }
  return age;
}

export function AboutSection() {
  const age = useMemo(
    () => calculateAge(siteConfig.personalInfo.birthDateISO),
    []
  );

  return (
    <section
      id="about"
      className="section-elevated py-24 lg:py-28 relative border-y border-[var(--border-subtle)]"
    >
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
            <div className="navy-card rounded-3xl p-6 sm:p-8 space-y-6 relative overflow-hidden">
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-2xl font-extrabold tracking-tight text-[var(--text-primary)]">
                  KAP<span className="text-[var(--steel-blue)]">.</span>
                </span>
                <span className="px-3 py-1 rounded-full text-[11px] font-ui uppercase tracking-wider bg-[var(--accent-soft)] text-[var(--accent-deep)] border border-[var(--border-subtle)]">
                  Biography
                </span>
              </div>

              {/* A. Professional Biography */}
              <div className="space-y-4 text-[15.5px] text-[var(--text-secondary)]">
                {siteConfig.about.paragraphs.map((paragraph, index) => (
                  <p key={index} className="about-description">
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* B. Brief Personal Details */}
              <div className="pt-5 border-t border-[var(--border-subtle)]">
                <p className="font-ui text-[11px] uppercase tracking-[0.18em] text-[var(--accent-deep)] font-semibold mb-3.5">
                  Brief Personal Details
                </p>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)]">
                    <Cake className="w-4 h-4 text-[var(--steel-blue)] shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <dt className="text-[10px] font-ui uppercase tracking-wider text-[var(--text-muted)]">
                        Birthday
                      </dt>
                      <dd className="text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
                        {siteConfig.personalInfo.dateOfBirth}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)]">
                    <Calendar className="w-4 h-4 text-[var(--steel-blue)] shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <dt className="text-[10px] font-ui uppercase tracking-wider text-[var(--text-muted)]">
                        Age
                      </dt>
                      <dd className="text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
                        {age} years old
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)]">
                    <User className="w-4 h-4 text-[var(--steel-blue)] shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <dt className="text-[10px] font-ui uppercase tracking-wider text-[var(--text-muted)]">
                        Gender
                      </dt>
                      <dd className="text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
                        {siteConfig.personalInfo.gender}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)]">
                    <MapPin className="w-4 h-4 text-[var(--steel-blue)] shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <dt className="text-[10px] font-ui uppercase tracking-wider text-[var(--text-muted)]">
                        Address
                      </dt>
                      <dd className="text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
                        {siteConfig.brand.location}
                      </dd>
                    </div>
                  </div>
                </dl>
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
