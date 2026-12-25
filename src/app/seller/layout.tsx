"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import SidebarManager from "@/components/layout/SidebarManager";


export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
     <div className="px-2 py-2 md:p-4 lg:p-6">
          <div className="grid grid-cols-1 md:grid-cols-[250px_1fr] gap-4">
            <aside className="hidden md:block relative">
              <SidebarManager  />
            </aside>
    
            <main className="min-h-screen text-gray-800">
              <div className="md:py-2 py-0">{children}</div>
            </main>
          </div>
        </div>
  );
}
