'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import en from './locales/en';
import ar from './locales/ur';

const translations = { en, ar };
const RTL_LANGUAGES = ['ar', 'ur'];

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('en');

  // Load saved preference on mount
  useEffect(() => {
    const saved = localStorage.getItem('language');
    if (saved && translations[saved]) {
      setLanguage(saved);
    }
  }, []);

  // Keep <html> lang/dir in sync whenever language changes
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = RTL_LANGUAGES.includes(language) ? 'rtl' : 'ltr';
    localStorage.setItem('language', language);
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'ar' ? 'en' : 'ar'));
  };

  // t('nav.home') -> looks up translations[language].nav.home
  const t = (key) => {
    const parts = key.split('.');
    let value = translations[language];
    for (const part of parts) {
      value = value?.[part];
    }
    return value ?? key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}