import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { isLanguage, type Language } from '../languages';
import { translations } from '../translations';

const storageKey = 'orialune-language';

function getInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem(storageKey);
    if (isLanguage(saved)) return saved;
  } catch {
    // The selector still works when browser storage is unavailable.
  }
  return 'es';
}

const LanguageContext = createContext<{
  language: Language;
  setLanguage: (language: Language) => void;
  t: (text: string) => string;
}>({ language: 'es', setLanguage: () => {}, t: text => text });

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState(getInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem(storageKey, language);
    } catch {
      // The current language is already kept in state.
    }
  }, [language]);

  const t = (text: string) => language === 'es' ? text : translations[language].get(text) ?? text;

  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>;
}

export const useLanguage = () => useContext(LanguageContext);
