// 'use client'

// import { SessionProvider } from "next-auth/react";
// import type { Session } from "next-auth";
// import type { ReactNode } from "react";

// import { Providers } from "@/components/Providers";
// import "./globals.css";
// import type { Metadata } from "next";
// import Analytics from "@/components/Analytics";
// import { Inter } from "next/font/google";
// import "../i18n/i18n"
// import { I18nProvider } from '@/components/I18nProvider';

// export const metadata: Metadata = {
//   title: "LapFarm",
//   description: "A Next.js blog app where user can read and write blog posts"
// };

// // If loading a variable font, you don't need to specify the font weight
// const inter = Inter({
//   subsets: ["latin"],
//   display: "swap",
// });

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <html lang="en" className={`light ${inter.className}`}>
//       <Analytics />
//       <body>
//         <I18nProvider>
//           <SessionProvider>
//             <Providers>
//               {children}
//             </Providers>
//           </SessionProvider>
//         </I18nProvider>
//       </body>
//     </html>
//   );
// }

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
// import "../i18n/i18n";
import Analytics from "@/components/Analytics";
import ClientLayout from "./ClientLayout";
import NotificationPrompt from "@/components/NotificationPrompt";

export const metadata: Metadata = {
  title: "LapFarm",
  description: "A Next.js blog app where user can read and write blog posts",
  manifest:"/manifest.webmanifest"
};

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) { 
  return (
    <html lang="en" className={`light ${inter.className}`}>
      <Analytics />
      <body>
        <ClientLayout>
          {children}
        </ClientLayout>
      </body>
    </html>
  );
}
