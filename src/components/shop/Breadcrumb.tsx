"use client";

import Link from "next/link";
import Icon from "@/components/Icon";
import { useTranslation } from "react-i18next";

export default function Breadcrumb({ name }: { name: string }) {
  const { t } = useTranslation();

  return (
    <div className="bg-white border-b border-neutral-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <nav className="flex items-center gap-2 text-sm text-neutral-gray">
          <Link href="/" className="hover:text-primary transition-colors">
            {t("home")}
          </Link>
          <Icon name="chevron-right" className="w-4 h-4" />
          <Link href="/shop" className="hover:text-primary transition-colors">
            {t("shop")}
          </Link>
          <Icon name="chevron-right" className="w-4 h-4" />
          <span className="text-neutral-charcoal">{name}</span>
        </nav>
      </div>
    </div>
  );
}
