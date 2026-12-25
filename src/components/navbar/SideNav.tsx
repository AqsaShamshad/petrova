"use client";

import { Button } from "@nextui-org/react";
import Link from "next/link";
import React from "react";
import Icon from "../Icon";
import { useTranslation } from "react-i18next";
import { usePathname } from "next/navigation";
import { useAppSelector } from "@/hooks/reduxHooks";

interface SideNavProps {
  mobile?: boolean;
  onNavigate?: () => void;
}

export default function SideNav({ mobile = false, onNavigate }: SideNavProps) {
  const { t } = useTranslation();
  const { user } = useAppSelector((state) => state.auth);
  const pathname = usePathname();

  // Filter links based on user role
  const filteredLinks = navLinks.filter((link) => {
    if (link.label === "listings" && user?.role !== "ADMIN" && user?.role !== "DOCTOR")
      return false;
    return true;
  });

  const SidebarContent = (
    <>
      <ul className="mb-4">
        {filteredLinks.map((link) => (
          <li key={link.id}>
            <Button
              as={Link}
              href={link.path || "/"}
              onPress={onNavigate} // closes mobile drawer when clicked
              className={`justify-start group text-black hover:underline hover:text-primary ${
                pathname === link.path ? "font-bold text-primary underline" : ""
              }`}
              variant="light"
              fullWidth
            >
              <span>{link.icon}</span>
              <span>{t(link.label)}</span>
            </Button>
          </li>
        ))}
        {mobile && !user && (
          <li>
            <Button
              as={Link}
              href="/signin"
              onPress={onNavigate}
              className="justify-start group text-black hover:underline hover:text-primary"
              variant="light"
              fullWidth
            >
              <Icon name="user" strokeWidth={1.25} />
              <span>{t("signIn")}</span>
            </Button>
          </li>
        )}
      </ul>

      <ul className="flex justify-around items-center">
        <li>
          <Button
            as={Link}
            href="https://www.facebook.com/profile.php?id=61553039450299"
            target="_blank"
            isIconOnly
            variant="light"
            color="success"
            className="text-black group"
          >
            <Icon name="facebook" strokeWidth={1.25} />
          </Button>
        </li>
        <li>
          <Button
            as={Link}
            href="https://www.youtube.com/"
            target="_blank"
            isIconOnly
            variant="light"
            color="success"
            className="text-black group"
          >
            <Icon name="youtube" strokeWidth={1.25} />
          </Button>
        </li>
        <li>
          <Button
            as={Link}
            href="https://www.instagram.com/lapfarm/"
            target="_blank"
            isIconOnly
            variant="light"
            color="success"
            className="text-black group"
          >
            <Icon name="instagram" strokeWidth={1.25} />
          </Button>
        </li>
      </ul>
    </>
  );

  // ✅ Desktop sidebar
  if (!mobile) {
    return (
      <aside className="hidden md:flex
    fixed top-[90px] left-0
    h-[calc(100vh-90px)]
    w-64
    flex-col justify-between
    bg-lightWhite
    px-4 py-4
    ">
        {SidebarContent}
      </aside>
    );
  }

  // ✅ Mobile sidebar
  return (
    <div className="flex flex-col bg-lightWhite rounded-lg p-4">
      {SidebarContent}
    </div>
  );
}

export const navLinks = [
  {
    id: 1,
    label: "home",
    path: "/",
    icon: <Icon name="home" strokeWidth={1.25} />,
  },
  {
    id: 2,
    label: "readingList",
    icon: <Icon name="bookmark" strokeWidth={1.25} />,
    path: "/reading-list",
  },
  {
    id: 3,
    label: "listings",
    path: "/listing",
    icon: <Icon name="scroll-text" strokeWidth={1.25} />,
  },
  {
    id: 7,
    label: "faq",
    path: "/faq",
    icon: <Icon name="lightbulb" strokeWidth={1.25} />,
  },
  {
    id: 9,
    label: "about",
    path: "/about-us",
    icon: <Icon name="user" strokeWidth={1.25} />,
  },
  {
    id: 10,
    label: "help",
    icon: <Icon name="help-circle" strokeWidth={1.25} />,
    path: "/help",
  },
  {
    id: 11,
    label: "contact",
    icon: <Icon name="contact" strokeWidth={1.25} />,
    path: "/contact-us",
  },
];
