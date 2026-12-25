"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "@/components/Icon";
import SidebarManager from "@/components/layout/SidebarManager";
import { getFcmToken } from "@/lib/firebaseClient";
import { fcmTokenManager } from "@/lib/fcmTokenManager";


export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  return (
     <div className="px-2 py-2 md:p-4 lg:p-6">
          <div className="grid grid-cols-1 md:grid-cols-[250px_1fr] gap-4">
            <aside className="hidden md:block relative">
              <SidebarManager  />
            </aside>
    
            {/* Main content area */}
            <main className="min-h-screen bg-lightWhite text-gray-800">
              <div className="md:py-2 py-0">{children}</div>
            </main>
          </div>
        </div>
  );
}
