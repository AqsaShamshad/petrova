"use client";

import { useTranslation } from "react-i18next";
import Icon from "@/components/Icon";

export default function EmptyState() {
  const { t } = useTranslation();

  return (
    <div className="bg-white rounded-lg shadow-sm p-12 text-center">
      <Icon name="package" className="w-16 h-16 text-gray-400 mx-auto mb-4" />
      <p className="text-gray-500">{t("no_orders")}</p>
    </div>
  );
}
