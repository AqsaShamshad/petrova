// hooks/useLanguagePersist.ts
import { useEffect, useState } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

export const useLanguagePersist = () => {
  const [language, setLanguage] = useState('en');
  const searchParams = useSearchParams();

  useEffect(() => {
    const paramsLang = searchParams.get('lang');
    const storedLang = typeof window !== 'undefined' 
      ? localStorage.getItem('i18nextLng') 
      : paramsLang;

    if (storedLang) {
      setLanguage(storedLang);
    }
  }, [searchParams]);

  return language;
};