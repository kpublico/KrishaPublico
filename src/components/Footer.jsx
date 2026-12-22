import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { siteConfig } from '../data/portfolioData';
import { SocialIcon } from './SocialIcons';

export function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className="relative bg-[#101C2C] text-[#F4F6F8] border-t border-[#1C3048]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-[#C7D0DA]/15">
            <div className="space-y-2.5">
              <a
                href="#home"
                className="font-display text-2xl font-extrabold tracking-tight text-[#F4F6F8] inline-block"
              >
                {siteConfig.brand.monogram}
                <span className="text-[#8FA8C3]">.</span>
              </a>
              <p className="text-sm text-[#C7D0DA]">
                {siteConfig.brand.monogram}. – {siteConfig.brand.fullName}
              </p>
              <p className="font-ui text-xs tracking-wide text-[#8FA8C3]">
                “{siteConfig.brand.heroQuote}”
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {siteConfig.contact.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target={social.id === 'email' ? undefined : '_blank'}
                  rel={social.id === 'email' ? undefined : 'noopener noreferrer'}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-xl bg-[#1C3048] border border-[#C7D0DA]/20 text-[#F4F6F8] hover:bg-[#8FA8C3] hover:border-[#8FA8C3] hover:text-[#101C2C] flex items-center justify-center transition-all"
                >
                  <SocialIcon id={social.id} className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-[#C7D0DA]/80 font-ui">
            <p className="font-medium text-[#F4F6F8]">
              Designed and Developed by Krisha Arellano Publico
            </p>
            <p>© 2026 All Rights Reserved.</p>
          </div>
        </div>
      </footer>

      {/* Back-to-Top Floating Button */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        title="Back to top"
        className={`fixed bottom-6 right-6 z-30 w-11 h-11 rounded-2xl btn-steel shadow-lg flex items-center justify-center transition-all duration-300 cursor-pointer ${
          showTop
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </>
  );
}
