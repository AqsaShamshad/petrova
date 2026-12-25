"use client";

import { useTranslation } from "react-i18next";
import Icon from "@/components/Icon";

export default function EmptyState({ onReset }: { onReset: () => void }) {
  const { t } = useTranslation();

  return (
    <div className="bg-white rounded-xl shadow-sm p-12 text-center">
      <Icon name="package" className="w-16 h-16 text-gray-400 mx-auto mb-4" />
      <h3 className="text-xl font-semibold text-gray-900 mb-2">
        {t("no_products_found")}
      </h3>
      <p className="text-gray-600 mb-4">{t("try_adjusting_filters")}</p>
      <button
        onClick={onReset}
        className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
      >
        {t("reset_filters")}
      </button>
    </div>
  );
}
