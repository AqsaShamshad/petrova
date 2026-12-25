// utils/languageStorage.ts
export const getStoredLang = (): string | null => {
  if (typeof window !== 'undefined') {
    return sessionStorage.getItem('preferredLang');
  }
  return null;
};

export const setStoredLang = (lang: string): void => {
  if (typeof window !== 'undefined') {
    sessionStorage.setItem('preferredLang', lang);
  }
};