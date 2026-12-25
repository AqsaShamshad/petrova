"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import Icon from "@/components/Icon";

export default function CartEmpty() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-neutral-light flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="w-24 h-24 bg-neutral-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
          <Icon name="shopping-cart" className="w-12 h-12 text-neutral-gray" />
        </div>

        <h2 className="text-2xl lg:text-3xl font-bold text-neutral-black mb-3">
          {t("empty_title")}
        </h2>

        <p className="text-neutral-gray mb-8 text-lg">{t("empty_subtitle")}</p>

        <Link
          href="/shop"
          className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition-all duration-200 shadow-sm hover:shadow-md"
        >
          <Icon name="store" className="w-5 h-5" />
          {t("browse_products")}
        </Link>
      </div>
    </div>
  );
}
