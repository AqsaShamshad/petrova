"use client"
import SidebarManager from "@/components/layout/SidebarManager";
import SideNav from "@/components/navbar/SideNav";
import React from "react";

export default function ReadingListLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="px-2 py-2 md:p-4 lg:p-6">
      <div className="grid grid-cols-1 md:grid-cols-[250px_1fr] gap-4">
        {/* Sidebar for medium screens and above */}
        <aside className="hidden md:block relative">
          <SidebarManager  />
        </aside>

        {/* Main content area */}
        <main className="min-h-screen bg-lightWhite text-gray-800">
          <div className="md:py-6 py-0">{children}</div>
        </main>
      </div>
    </div>
  );
}
