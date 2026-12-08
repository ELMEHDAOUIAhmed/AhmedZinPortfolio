import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../data/translations';

const Header: React.FC = () => {
  const { language, toggleLanguage } = useLanguage();
  const t = translations[language];
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  const navItems = [
    { id: 'experience', label: t.nav.experience },
    { id: 'projects', label: t.nav.projects },
    { id: 'contact', label: t.nav.contact },
  ];

  const languageButton = (
    <button
      onClick={toggleLanguage}
      className="font-mono text-xs uppercase tracking-wider text-ink-soft hover:text-accent transition-colors px-1 py-1"
      aria-label={language === 'en' ? 'Passer en français' : 'Switch to English'}
    >
      {language === 'en' ? 'EN / fr' : 'FR / en'}
    </button>
  );

  return (
    <>
      {/* Desktop header */}
      <header className="hidden md:block fixed top-0 left-0 right-0 z-50 bg-paper border-b border-rule">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between h-14">
            <a href="#hero" className="text-base font-bold tracking-tight">
              AhmedZin<span className="text-accent">.</span>
            </a>

            <div className="flex items-center gap-8">
              <nav className="flex items-center gap-6">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="text-sm text-ink-soft hover:text-ink underline-offset-4 hover:underline decoration-accent decoration-2"
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
              {languageButton}
            </div>
          </div>
        </div>
      </header>

      {/* Mobile bottom bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50">
        <nav className="bg-paper border-t border-ink">
          <div className="px-4 flex items-center justify-between h-14">
            <a href="#hero" className="text-base font-bold tracking-tight">
              AhmedZin<span className="text-accent">.</span>
            </a>
            <div className="flex items-center gap-5">
              {languageButton}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="font-mono text-xs uppercase tracking-wider text-ink px-1 py-1"
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-menu"
              >
                {isMobileMenuOpen ? 'Close' : 'Menu'}
              </button>
            </div>
          </div>
        </nav>
      </div>

      {/* Mobile menu sheet */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-40" id="mobile-menu">
          <div className="absolute inset-0 bg-ink/40" onClick={() => setIsMobileMenuOpen(false)} />
          <div className="absolute bottom-14 left-0 right-0 bg-paper border-t border-ink">
            <ul>
              {navItems.map((item) => (
                <li key={item.id} className="border-b border-rule last:border-b-0">
                  <button
                    onClick={() => scrollToSection(item.id)}
                    className="w-full text-left px-4 py-4 text-lg font-semibold hover:text-accent"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
