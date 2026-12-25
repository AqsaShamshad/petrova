'use client'

import { I18nextProvider } from 'react-i18next';
import type { i18n as I18nType } from 'i18next';

interface I18nProviderProps {
  children: React.ReactNode;
  i18n?: I18nType; // Add this prop if missing
}

export function I18nProvider({ children, i18n }: I18nProviderProps) {
  if (i18n) {
    return (
      <I18nextProvider i18n={i18n}>
        {children}
      </I18nextProvider>
    );
  }
  
  return <>{children}</>;
}