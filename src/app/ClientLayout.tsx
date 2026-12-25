'use client'

import { SessionProvider } from "next-auth/react";
import { Providers } from "@/components/Providers";
import { I18nextProvider } from 'react-i18next';
import i18n from '../i18n/i18n';
import { initReactI18next } from 'react-i18next';
import { getI18nConfig } from '../i18n/i18n';
import { useEffect, useState } from 'react';

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isI18nInitialized, setIsI18nInitialized] = useState(false);

  useEffect(() => {
    if (!i18n.isInitialized) {
      i18n
        .use(initReactI18next)
        .init(getI18nConfig('en'))
        .then(() => {
          setIsI18nInitialized(true);
          console.log('i18n initialized');
        })
        .catch((err) => console.error('i18n init error:', err));
    } else {
      setIsI18nInitialized(true);
    }
  }, []);

  useEffect(() => {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker
      .register("/firebase-messaging-sw.js")
      .then((registration) => {
        console.log("Service Worker registered:", registration);
      })
      .catch((err) => {
        console.error("Service Worker registration failed:", err);
      });
  }
}, []);

  if (!isI18nInitialized) {
    return <div className="flex items-start justify-center">Loading...</div>;
  }

  return (
    <I18nextProvider i18n={i18n}>
      <SessionProvider>
        <Providers>
          {children}
        </Providers>
      </SessionProvider>
    </I18nextProvider>
  );
}