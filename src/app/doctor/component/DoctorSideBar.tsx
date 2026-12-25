"use client";

import { useState } from "react";
import { Button } from "@nextui-org/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslation } from "react-i18next";
import Icon from "@/components/Icon";

const doctorLinks = [
  {
    id: 1,
    label: "dashboard",
    path: "/doctor",
    icon: <Icon name="layout-dashboard" strokeWidth={1.25} />,
  },
  {
    id: 2,
    label: "appointments",
    path: "/doctor/appointments",
    icon: <Icon name="calendar" strokeWidth={1.25} />,
  },

];

interface DoctorSidebarProps {
  mobile?: boolean;
  onNavigate?: () => void;
}

export default function DoctorSidebar({ mobile = false, onNavigate }: DoctorSidebarProps) {
  const { t } = useTranslation();
  const pathname = usePathname();

  const SidebarContent = (
    <div>
     
      <ul>
        {doctorLinks.map((link) => (
          <li key={link.id}>
            <Button
              as={Link}
              href={link.path}
              onPress={onNavigate} // closes mobile sidebar when link is clicked
              className={`justify-start gap-3 mb-2 ${
                pathname === link.path
                  ? "text-primary font-semibold underline"
                  : "text-black"
              }`}
              variant="light"
              fullWidth
            >
              {link.icon}
              {t(link.label)}
            </Button>
          </li>
        ))}
      </ul>
    </div>
  );

 // Desktop Sidebar
if (!mobile) {
  return (
    <aside className="hidden md:flex flex-col justify-between bg-lightWhite w-64 h-[calc(100vh-90px)] sticky top-[90px] p-4 overflow-y-auto">
      {SidebarContent}
    </aside>
  );
}


  // Mobile Sidebar
  return (
    <div className="flex flex-col bg-lightWhite rounded-lg py-2">
      {SidebarContent}
    </div>
  );
}
