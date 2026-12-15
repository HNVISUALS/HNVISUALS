import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface NavbarProps {
  onBeforeNavigate?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onBeforeNavigate }) => {
  const { lang, setLang, t } = useLanguage();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  // Ordered strictly to match the Reels-first architecture:
  // Hero -> 01 Reels -> 02 Serviços -> 03 IA -> 04 Direct Response -> 05 Cursos -> 06 Sobre -> 07 Arquivo -> 09 Contato
  const navItems = [
    { id: 'reels', label: t.nav.reels },
    { id: 'services', label: t.nav.services },
    { id: 'ai-lab', label: t.nav.aiLab },
    { id: 'direct-response', label: t.nav.directResponse },
    { id: 'courses', label: t.nav.courses },
    { id: 'about', label: t.nav.about },
    { id: 'portfolio', label: t.nav.portfolio },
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
    onBeforeNavigate?.();
    window.requestAnimationFrame(() => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-[60] border-b border-[#f2e8d8]/15 bg-[#101112]/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 sm:gap-4 px-4 sm:px-8">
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
              className="h-9 sm:h-11 w-auto object-contain"
            />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-4" aria-label="Main navigation">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#dfd2be] hover:text-[#f2e8d8] chromatic-hover transition-colors cursor-pointer"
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
              className="flex items-center border border-[#684638]/80 bg-[#1d2021] p-0.5 font-mono-tech text-[10px] sm:text-[11px]"
            >
              <button
                type="button"
                onClick={() => setLang('pt')}
                aria-pressed={lang === 'pt'}
                className={`px-2 sm:px-2.5 py-1 transition-colors cursor-pointer ${
                  lang === 'pt'
                    ? 'bg-[#e50920] text-[#f2e8d8] font-semibold'
                    : 'text-[#dfd2be] hover:text-[#f2e8d8]'
                }`}
              >
                PT
              </button>
              <span className="text-[#f2e8d8]/25 px-0.5">|</span>
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={`px-2 sm:px-2.5 py-1 transition-colors cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#e50920] text-[#f2e8d8] font-semibold'
                    : 'text-[#dfd2be] hover:text-[#f2e8d8]'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? t.nav.closeMenu : t.nav.menu}
              className="xl:hidden flex items-center gap-1.5 border border-[#684638]/80 bg-[#1d2021] px-2.5 py-1.5 font-mono-tech text-xs text-[#f2e8d8] hover:border-[#e50920] transition-colors cursor-pointer"
            >
              {menuOpen ? <X className="h-4 w-4 text-[#e50920]" /> : <Menu className="h-4 w-4" />}
              <span className="hidden sm:inline">{t.nav.menu}</span>
            </button>
          </div>
        </div>

        {/* Brand Red Playhead Progress Bar */}
        <div className="h-[2px] w-full bg-[#1d2021]">
          <div
            className="h-full bg-[#e50920] transition-all duration-75"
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
            className="fixed inset-0 z-[55] flex flex-col justify-center bg-[#101112] px-6 sm:px-8 pt-20 pb-8 overflow-y-auto xl:hidden"
          >
            <div className="space-y-3 max-w-md mx-auto w-full">
              {navItems.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className="flex w-full items-baseline justify-between border-b border-[#684638]/40 pb-2.5 text-left group cursor-pointer"
                >
                  <span className="font-display text-2xl sm:text-3xl font-bold tracking-wide text-[#f2e8d8] group-hover:text-[#e50920] transition-colors">
                    {item.label}
                  </span>
                  <span className="font-mono-tech text-xs text-[#e50920]">0{idx + 1}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
