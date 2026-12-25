import React, { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X, Download, Loader2 } from 'lucide-react';
import { siteConfig } from '../data/portfolioData';
import { downloadGeneratedCv } from '../utils/generateCvPdf';
import { BrandLogo } from './BrandLogo';

export function Navbar({ activeSection, theme, toggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [cvBusy, setCvBusy] = useState(false);

  const handleCvClick = async () => {
    setMobileOpen(false);
    setCvBusy(true);
    try {
      await downloadGeneratedCv();
    } catch {
      // handled silently in header button
    } finally {
      setCvBusy(false);
    }
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`site-header fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled ? 'site-header--scrolled py-2' : 'py-2.5 sm:py-3'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-8">
        <div className="flex items-center justify-between gap-2 sm:gap-4 min-w-0">
          {/* Brand Logo: Compact KP Monogram */}
          <a
            href="#home"
            onClick={handleNavClick}
            className="group flex items-center gap-1.5 py-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--steel-blue)] rounded-lg shrink-0"
            aria-label="KAP — Krisha Arellano Publico Home"
          >
            <BrandLogo variant="icon" tone="auto" size={28} />
            <span className="font-display text-[15px] sm:text-base font-extrabold tracking-tight text-[var(--text-primary)] leading-none">
              {siteConfig.brand.monogram}
              <span className="text-[var(--steel-blue)]">.</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-0.5 min-w-0"
          >
            {siteConfig.navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  className={`nav-link-underline relative px-2.5 py-1.5 rounded-lg font-ui text-[13px] font-medium whitespace-nowrap transition-colors duration-200 ${
                    isActive
                      ? 'text-[var(--text-primary)] bg-[var(--accent-soft)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-hover)]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCvClick}
              disabled={cvBusy}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-ui text-xs font-semibold tracking-wide border border-[var(--border-subtle)] bg-[var(--surface-card)]/90 text-[var(--text-primary)] hover:border-[var(--steel-blue)] hover:bg-[var(--accent-soft)] transition-all cursor-pointer disabled:opacity-60 whitespace-nowrap"
            >
              {cvBusy ? (
                <Loader2 className="w-3.5 h-3.5 text-[var(--accent-deep)] animate-spin" />
              ) : (
                <Download className="w-3.5 h-3.5 text-[var(--accent-deep)]" />
              )}
              <span>{cvBusy ? '...' : 'CV'}</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              className="p-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-card)]/90 text-[var(--text-primary)] hover:border-[var(--steel-blue)] transition-all cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-[var(--steel-blue)]" />
              ) : (
                <Moon className="w-4 h-4 text-[var(--deep-slate)]" />
              )}
            </button>

            {/* Mobile / Tablet menu toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              className="xl:hidden p-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-card)]/90 text-[var(--text-primary)] hover:border-[var(--steel-blue)] transition-all cursor-pointer"
            >
              {mobileOpen ? <X className="w-4 h-4 sm:w-5 sm:h-5" /> : <Menu className="w-4 h-4 sm:w-5 sm:h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Smoothly Animated Mobile / Tablet Navigation Drawer */}
      <div
        id="mobile-navigation"
        aria-hidden={!mobileOpen}
        className={`xl:hidden mobile-drawer ${mobileOpen ? 'is-open' : ''}`}
      >
        <div className="mobile-drawer-inner">
          <div className="mt-3 mx-3 sm:mx-4 rounded-2xl navy-card p-3.5 sm:p-4 shadow-xl border border-[var(--border-subtle)]">
            <nav aria-label="Mobile Navigation" className="grid max-[360px]:grid-cols-1 grid-cols-2 sm:grid-cols-3 gap-1.5">
              {siteConfig.navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={handleNavClick}
                    aria-current={isActive ? 'page' : undefined}
                    className={`px-3.5 py-2.5 rounded-xl font-ui text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[var(--accent-soft)] text-[var(--text-primary)] border border-[var(--steel-blue)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-hover)]'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>
            <div className="mt-3 pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
              <span className="font-ui text-[11px] text-[var(--text-muted)]">
                {siteConfig.brand.personalTagline}
              </span>
              <button
                type="button"
                onClick={handleCvClick}
                disabled={cvBusy}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold btn-steel cursor-pointer disabled:opacity-60"
              >
                <Download className="w-3.5 h-3.5" />
                {cvBusy ? 'Generating...' : 'Download CV'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
