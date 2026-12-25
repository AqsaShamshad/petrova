"use client";

import Icon from "@/components/Icon";
import { useTranslation } from "react-i18next";

export default function OutOfStock() {
  const { t } = useTranslation();

  return (
    <div className="text-center py-8">
      <Icon name="x-circle" className="w-12 h-12 text-error mx-auto mb-4" />
      <p className="text-lg font-semibold text-neutral-charcoal mb-2">
        {t("out_of_stock")}
      </p>
      <p className="text-neutral-gray mb-6">
        {t("currently_unavailable")}
      </p>
      <button className="inline-flex items-center gap-2 px-6 py-3 bg-secondary text-white font-medium rounded-lg hover:bg-secondary-dark transition-colors">
        <Icon name="bell" className="w-4 h-4" />
        {t("notify_when_available")}
      </button>
    </div>
  );
}
