// hooks/useLocalizedRouter.ts
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { setStoredLang } from "@/utils/languageStorage";

export const useLocalizedRouter = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  // ✅ Determine current language from URL or fallback
  const getCurrentLang = () => {
    const urlLang = searchParams.get("lang");
    return urlLang || "en";
  };

  const currentLang = getCurrentLang();

  // ✅ Build a localized URL with correct language query param
  const createLocalizedUrl = (path: string, lang: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("lang", lang);

    // Keep storage and i18next in sync
    setStoredLang(lang);
    if (typeof window !== "undefined") {
      localStorage.setItem("i18nextLng", lang);
    }

    return `${path}?${params.toString()}`;
  };

  // ✅ Push navigation (auto uses current language if none provided)
  const push = (path: string, lang?: string) => {
    const targetLang = lang || currentLang;
    const url = createLocalizedUrl(path, targetLang);
    router.push(url);
  };

  // ✅ Replace navigation (auto uses current language if none provided)
  const replace = (path: string, lang?: string) => {
    const targetLang = lang || currentLang;
    const url = createLocalizedUrl(path, targetLang);
    router.replace(url);
  };

  return {
    push,
    replace,
    currentLang,
    pathname,
  };
};
