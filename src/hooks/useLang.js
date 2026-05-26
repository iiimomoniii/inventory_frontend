import { useState, useCallback } from 'react';

export function useLang() {
  const [lang, setLang] = useState(localStorage.getItem('lang') || 'en');

  const changeLang = useCallback((l) => {
    setLang(l);
    localStorage.setItem('lang', l);
  }, []);

  // ดึง message ตามภาษาจาก error response
  const getErrorMessage = useCallback((data) => {
    if (!data) return 'Error';
    if (lang === 'th' && data.messageTH) return data.messageTH;
    if (data.messageEN) return data.messageEN;
    return data.message || 'Error';
  }, [lang]);

  return { lang, changeLang, getErrorMessage };
}
