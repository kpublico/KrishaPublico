import React, { useMemo, useState } from 'react';
import { siteConfig } from './data/portfolioData';
import { useTheme } from './hooks/useTheme';
import { useActiveSection } from './hooks/useActiveSection';
import { Navbar } from './components/Navbar';
import { ScrollProgress } from './components/ScrollProgress';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { PersonalInformationSection } from './components/PersonalInformationSection';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { MastersActivitiesSection } from './components/MastersActivitiesSection';
import { ProjectModal } from './components/ProjectModal';
import { AchievementsSection } from './components/AchievementsSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const sectionIds = useMemo(() => siteConfig.navLinks.map((l) => l.id), []);
  const activeSection = useActiveSection(sectionIds);
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] relative">
      {/* Skip Link for Keyboard Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-xl btn-steel focus:font-semibold"
      >
        Skip to main content
      </a>

      <ScrollProgress />
      <Navbar activeSection={activeSection} theme={theme} toggleTheme={toggleTheme} />

      <main id="main-content">
        <Hero />

        <div className="relative">
          {/* Subtle section divider ambient wash */}
          <div
            className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[var(--border-strong)]/40 to-transparent"
            aria-hidden="true"
          />
          <AboutSection />
          <PersonalInformationSection />
          <EducationSection />
          <ExperienceSection />
          <SkillsSection />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <MastersActivitiesSection />
          <AchievementsSection />
          <CertificationsSection
            selectedCert={selectedCert}
            onSelectCert={setSelectedCert}
          />
          <ContactSection />
        </div>
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
