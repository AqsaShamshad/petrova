// components/LanguageDetector.tsx
"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import i18n from "@/i18n/i18n";
import { getStoredLang, setStoredLang } from "@/utils/languageStorage";

const LanguageDetector = () => {
  const searchParams = useSearchParams();
  const urlLang = searchParams.get("lang");
  const storedLang = getStoredLang();

  useEffect(() => {
    // Priority: URL param > session storage > default 'en'
    const targetLang = urlLang || storedLang || "en";
    
    if (targetLang && (targetLang === "en" || targetLang === "ur")) {
      i18n.changeLanguage(targetLang);
      
      // Update session storage if URL has a different lang than stored
      if (urlLang && urlLang !== storedLang) {
        setStoredLang(urlLang);
      }
      
      // If no URL param but we have stored lang, update URL
      if (!urlLang && storedLang) {
        setStoredLang(targetLang);
      }
    }
  }, [urlLang, storedLang]);

  return null;
};

export default LanguageDetector;