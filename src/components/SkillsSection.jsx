import React, { useState } from 'react';
import { Code2, Compass, Database, Layers, Check } from 'lucide-react';
import { siteConfig } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';
import { Reveal } from './Reveal';

const categoryIcons = {
  Code2,
  Database,
  Layers,
  Compass,
};

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? siteConfig.skillCategories
      : siteConfig.skillCategories.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="section-cloud py-24 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <Reveal className="flex-1">
            <SectionHeader
              eyebrow="04 · Skills & Expertise"
              title="Technical Stack & Competencies"
              description="Practical languages, frameworks, database technologies, and professional capabilities applied across software development, research, and instruction."
            />
          </Reveal>

          {/* Clean Category Filter Tabs */}
          <Reveal delay={80}>
            <div
              role="tablist"
              aria-label="Filter skill categories"
              className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-[var(--surface-card)] border border-[var(--border-subtle)] shadow-sm mb-0 md:mb-14"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === 'all'}
                onClick={() => setSelectedCategory('all')}
                className={`px-3.5 py-2 rounded-xl font-ui text-xs font-semibold transition-all cursor-pointer ${
                  selectedCategory === 'all'
                    ? 'btn-steel shadow-sm'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                All
              </button>
              {siteConfig.skillCategories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-3.5 py-2 rounded-xl font-ui text-xs font-semibold transition-all cursor-pointer ${
                    selectedCategory === category.id
                      ? 'btn-steel shadow-sm'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {category.title}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <div
          className={`grid gap-6 ${
            visibleCategories.length === 1 ? 'grid-cols-1 max-w-2xl' : 'md:grid-cols-2'
          }`}
        >
          {visibleCategories.map((category, idx) => {
            const Icon = categoryIcons[category.icon] || Code2;
            return (
              <Reveal key={category.id} delay={idx * 75}>
                <article className="h-full navy-card navy-card-interactive rounded-3xl p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-5">
                      <div className="flex items-center gap-3.5">
                        <div className="w-12 h-12 rounded-2xl bg-[var(--accent-soft)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--accent-deep)] shrink-0">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                            {category.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-[var(--text-muted)]">
                            {category.subtitle}
                          </p>
                        </div>
                      </div>
                      <span className="font-ui text-xs px-2.5 py-1 rounded-lg bg-[var(--bg-primary)] text-[var(--accent-deep)] border border-[var(--border-subtle)] shrink-0">
                        {category.skills.length} {category.skills.length === 1 ? 'item' : 'items'}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2.5 pt-2">
                      {category.skills.map((skill) => (
                        <span
                          key={skill}
                          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium bg-[var(--bg-primary)] text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-[var(--steel-blue)] transition-all duration-200"
                        >
                          <Check className="w-3.5 h-3.5 text-[var(--steel-blue)] shrink-0" />
                          <span>{skill}</span>
                        </span>
                      ))}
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
