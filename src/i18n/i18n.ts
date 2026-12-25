import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './en.json';
import ur from './ur.json';

const resources = {
  en: { translation: en },
  ur: { translation: ur },
};

export const getI18nConfig = (lng: string) => ({
  resources,
  lng,
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
});

export default i18n;