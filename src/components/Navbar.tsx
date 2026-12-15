import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export const Navbar: React.FC = () => {
  const { lang, setLang, t } = useLanguage();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { id: 'portfolio', label: t.nav.portfolio },
    { id: 'direct-response', label: t.nav.directResponse },
    { id: 'ai-lab', label: t.nav.aiLab },
    { id: 'aniko', label: t.nav.aniko },
    { id: 'about', label: t.nav.about },
    { id: 'contact', label: t.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.min(Math.max(window.scrollY / docHeight, 0), 1));
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 border-b border-[#CFC5B4]/15 bg-[#101112]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 sm:gap-4 px-4 sm:px-8">
          {/* Official Brand Logo (H.N Visual — Proportions & Clear Space Preserved) */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('home');
            }}
            aria-label="H.N Visual — Início"
            className="flex items-center py-1.5 shrink-0"
          >
            <img
              src="/images/brand/hn-visuals-logo.png"
              alt="H.N Visual — Edição e Motion"
              className="h-10 sm:h-11 w-auto object-contain"
            />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className="font-mono-tech text-[11px] uppercase tracking-[0.15em] text-[#CFC5B4]/85 hover:text-[#E8E5DC] chromatic-hover transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Controls: PT | EN Switcher + Mobile Toggle */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div
              role="group"
              aria-label="Language switcher"
              className="flex items-center border border-[#684638]/70 bg-[#252A2B]/60 p-0.5 font-mono-tech text-[10px] sm:text-[11px]"
            >
              <button
                type="button"
                onClick={() => setLang('pt')}
                aria-pressed={lang === 'pt'}
                className={`px-2 sm:px-2.5 py-1 transition-colors cursor-pointer ${
                  lang === 'pt'
                    ? 'bg-[#176B70] text-[#E8E5DC] font-semibold'
                    : 'text-[#CFC5B4]/75 hover:text-[#E8E5DC]'
                }`}
              >
                PT
              </button>
              <span className="text-[#CFC5B4]/25 px-0.5">|</span>
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={`px-2 sm:px-2.5 py-1 transition-colors cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#176B70] text-[#E8E5DC] font-semibold'
                    : 'text-[#CFC5B4]/75 hover:text-[#E8E5DC]'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? t.nav.closeMenu : t.nav.menu}
              className="lg:hidden flex items-center gap-1.5 border border-[#684638]/70 bg-[#252A2B]/80 px-2.5 py-1.5 font-mono-tech text-xs text-[#E8E5DC] hover:border-[#176B70] transition-colors cursor-pointer"
            >
              {menuOpen ? <X className="h-4 w-4 text-[#B9474B]" /> : <Menu className="h-4 w-4" />}
              <span className="hidden sm:inline">{t.nav.menu}</span>
            </button>
          </div>
        </div>

        {/* Petroleum Green → Araripe Red Playhead Progress Bar */}
        <div className="h-[2px] w-full bg-[#252A2B]">
          <div
            className="h-full bg-gradient-to-r from-[#176B70] to-[#B9474B] transition-all duration-75"
            style={{ width: `${scrollProgress * 100}%` }}
          />
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-30 flex flex-col justify-center bg-[#101112] px-8 pt-20 lg:hidden"
          >
            <div className="space-y-4">
              {navItems.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className="flex w-full items-baseline justify-between border-b border-[#684638]/40 pb-3 text-left group cursor-pointer"
                >
                  <span className="font-display text-3xl font-bold tracking-wide text-[#E8E5DC] group-hover:text-[#B9474B] transition-colors">
                    {item.label}
                  </span>
                  <span className="font-mono-tech text-xs text-[#176B70]">0{idx + 1}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
