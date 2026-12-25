"use client";

import React from "react";
import Icon from "@/components/Icon";
import { useTranslation } from "react-i18next";

export default function ReviewsSection({ reviews }: { reviews: any[] }) {
  const { t } = useTranslation();

  return (
    <div className="bg-white rounded-xl shadow-sm border p-4">
      <h2 className="text-lg font-semibold mb-4 text-gray-800 flex items-center">
        <Icon name="star" size={18} className="mr-2 text-yellow-500" />
        {t("reviews")}
      </h2>

      {reviews.length ? (
        <ul className="space-y-3">
          {reviews.map((r) => (
            <li key={r.id} className="border-b last:border-none pb-2">
              <p className="font-medium text-gray-700">{r.name}</p>
              <p className="text-yellow-500 text-sm">{"⭐".repeat(r.rating)}</p>
              <p className="text-gray-600 text-sm">{r.comment}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500 text-sm">{t("noReviews")}</p>
      )}
    </div>
  );
}
