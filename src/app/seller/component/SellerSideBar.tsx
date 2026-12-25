"use client";

import { useState } from "react";
import { Button } from "@nextui-org/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslation } from "react-i18next";
import Icon from "@/components/Icon";

const sellerLinks = [
  { id: 1, label: "dashboard", path: "/seller", icon: <Icon name="layout-dashboard" /> },
  { id: 2, label: "products", path: "/seller/products", icon: <Icon name='shopping-bag' /> },
  { id: 3, label: "orders", path: "/seller/orders", icon: <Icon name='list-ordered' /> },
];

export default function SellerSideBar({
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
          {sellerLinks.map((link) => (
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
                onPress={onNavigate} 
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
