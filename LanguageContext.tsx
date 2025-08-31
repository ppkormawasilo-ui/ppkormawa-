import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'IND' | 'ENG';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, translations: { IND: string; ENG: string }) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    // Get from localStorage or default to 'IND'
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('language') as Language;
      return saved || 'IND';
    }
    return 'IND';
  });

  useEffect(() => {
    // Save to localStorage whenever language changes
    localStorage.setItem('language', language);
    
    // Update document lang attribute for accessibility
    document.documentElement.lang = language === 'IND' ? 'id' : 'en';
  }, [language]);

  const t = (key: string, translations: { IND: string; ENG: string }) => {
    return translations[language] || translations.IND;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}