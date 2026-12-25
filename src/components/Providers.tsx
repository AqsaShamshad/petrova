"use client";

import { NextUIProvider } from "@nextui-org/react";
import Navbar from "./navbar/Navbar";
import { Provider } from "react-redux";
import { store } from "@/redux/store";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { Toaster } from "react-hot-toast";
import { useState, useEffect } from "react";
import { usePathname, useSearchParams, useRouter } from "next/navigation";
import LanguageDetector from "./LanguageDetector";
import { getStoredLang, setStoredLang } from "@/utils/languageStorage";
import { useAppSelector } from "@/hooks/reduxHooks";
import { useSession } from "next-auth/react";
import { useFCMTokenSync } from "@/hooks/useFCMTokenSync";
import NotificationPrompt from "./NotificationPrompt";

function ContentWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, loading } = useAppSelector((state) => state.auth);

    const { data: session } = useSession();
  useFCMTokenSync(session?.user?.id , session?.user?.role);
  // Define route patterns
  const hideNavBarPaths = [
    "/signin",
    "/signup", 
    "/writer-signup-page",
    "/forgot-password",
    "/reset-password",
    "/doctor-signup"
  ];
  
  const publicPathPatterns = [
    /^\/$/,
    /^\/signin$/,
    /^\/signup$/,
    /^\/writer-signup-page$/,
    /^\/forgot-password$/,
    /^\/reset-password$/,
    /^\/setting$/,
    /^\/reading-list$/,
    /^\/search$/,
    /^\/contact-us$/,
    /^\/help$/,
    /^\/dashboard$/,
    /^\/category\/[^/]+$/, // matches /category/:categoryId
    /^\/[^/]+\/[^/]+$/, // matches /:userId/:postId
    /^\/unauthorized$/
  ];

  const writerOnlyPathPatterns = [
    /^\/new$/,
    /^\/listing$/
  ];

  // Check if current path matches any pattern
  const isPublic = publicPathPatterns.some(pattern => pattern.test(pathname));
  const isWriterRoute = writerOnlyPathPatterns.some(pattern => pattern.test(pathname));
  const hideNavbar = hideNavBarPaths.some(pattern => pattern === pathname);

  // Language detection logic
  useEffect(() => {
    const urlLang = searchParams.get("lang");
    const storedLang = getStoredLang();

    if (!urlLang && storedLang) {
      const params = new URLSearchParams(searchParams.toString());
      params.set("lang", storedLang);
      router.replace(`${pathname}?${params.toString()}`);
    } else if (!urlLang && !storedLang) {
      setStoredLang("en");
      const params = new URLSearchParams(searchParams.toString());
      params.set("lang", "en");
      router.replace(`${pathname}?${params.toString()}`);
    }
  }, [pathname, searchParams, router]);

  // Route protection logic
  useEffect(() => {
    if (loading) return; // Don't do anything while auth status is loading

    if (!isPublic) {
      if (!user) {
        router.replace("/signin");
      } else if (isWriterRoute && user.role !== "ADMIN") {
        router.replace("/unauthorized");
      }
    }
  }, [pathname, user, loading, isPublic, isWriterRoute, router]);

  return (
    <>
      <LanguageDetector />
              <NotificationPrompt />
      
      {!hideNavbar && <Navbar />}
      <Toaster />
      {children}
    </>
  );
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <Provider store={store}>
        <NextUIProvider>
          <ContentWrapper>{children}</ContentWrapper>
        </NextUIProvider>
      </Provider>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}