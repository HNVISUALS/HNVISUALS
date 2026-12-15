import React, { createContext, useContext, useEffect, useState } from 'react';
import { translations, type Language, type TranslationSchema } from './translations';

interface LanguageContextValue {
  lang: Language;
  setLang: (next: Language) => void;
  t: TranslationSchema;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function detectInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'pt';
  const path = window.location.pathname.toLowerCase();
  if (path.startsWith('/en')) return 'en';
  if (path.startsWith('/pt')) return 'pt';

  const params = new URLSearchParams(window.location.search);
  const queryLang = params.get('lang');
  if (queryLang === 'en' || queryLang === 'pt') return queryLang;

  const saved = window.localStorage.getItem('hne_lang');
  if (saved === 'en' || saved === 'pt') return saved;

  return 'pt';
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(detectInitialLanguage);

  const setLang = (next: Language) => {
    setLangState(next);
    try {
      window.localStorage.setItem('hne_lang', next);
      const hash = window.location.hash || '';
      window.history.replaceState(null, '', `/${next}${hash}`);
    } catch {
      // Ignore history/storage errors in restricted contexts
    }
  };

  useEffect(() => {
    const schema = translations[lang];
    document.documentElement.lang = schema.meta.htmlLang;
    document.title = schema.meta.title;
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
