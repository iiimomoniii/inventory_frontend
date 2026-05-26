import { createContext, useContext, useState, useCallback } from 'react';
import translations from '../i18n/translations';

const LangContext = createContext(null);

export function LangProvider({ children }) {
  const [lang, setLang] = useState(localStorage.getItem('lang') || 'en');

  const changeLang = useCallback((l) => {
    setLang(l);
    localStorage.setItem('lang', l);
  }, []);

  // t('key') — แปล UI label
  const t = useCallback((key) => {
    return translations[lang]?.[key] || translations['en'][key] || key;
  }, [lang]);

  // getErrorMessage — ดึง message จาก API error ตามภาษา
  const getErrorMessage = useCallback((data) => {
    if (!data) return 'Error';
    if (lang === 'th' && data.messageTH) return data.messageTH;
    if (data.messageEN) return data.messageEN;
    return data.message || 'Error';
  }, [lang]);

  return (
    <LangContext.Provider value={{ lang, changeLang, t, getErrorMessage }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
