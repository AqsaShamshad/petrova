"use client";

import { useState } from "react";
import { Button } from "@nextui-org/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslation } from "react-i18next";
import Icon from "@/components/Icon";

const adminLinks = [
  { id: 1, label: "dashboard", path: "/admin", icon: <Icon name="layout-dashboard" /> },
  { id: 2, label: "doctors", path: "/admin/doctors", icon: <Icon name="stethoscope" /> },
  // { id: 3, label: "patients", path: "/admin/patients", icon: <Icon name="users" /> },
  // { id: 4, label: "appointments", path: "/admin/appointments", icon: <Icon name="calendar" /> },
  // { id: 5, label: "reviews", path: "/admin/reviews", icon: <Icon name="star" /> },
  // { id: 6, label: "settings", path: "/admin/settings", icon: <Icon name="settings" /> },
];

export default function AdminSideBar({
  mobile = false,
  onNavigate,
}: {
  mobile?: boolean;
  onNavigate?: () => void;
}) {
  const { t } = useTranslation();
  const pathname = usePathname();

  return (
    <aside
      className={`flex flex-col justify-between bg-lightWhite  w-64  py-2
        ${mobile ? "" : "sticky top-[90px] h-screen hidden md:flex"}
      `}
    >
      <div>
       

        <ul>
          {adminLinks.map((link) => (
            <li key={link.id}>
              <Button
                as={Link}
                href={link.path}
                className={`justify-start gap-3 mb-2 ${
                  pathname === link.path
                    ? "text-primary font-semibold underline"
                    : "text-black"
                }`}
                variant="light"
                fullWidth
                onPress={onNavigate} // <-- closes mobile drawer when clicked
              >
                {link.icon}
                {t(link.label)}
              </Button>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
