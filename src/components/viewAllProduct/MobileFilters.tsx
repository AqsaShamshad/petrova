"use client";

import { useTranslation } from "react-i18next";
import Icon from "@/components/Icon";

export default function MobileFilters({
  priceRange,
  setPriceRange,
  resetFilters,
  setShowFilters,
}: any) {
  const { t } = useTranslation();

  return (
    <div className="fixed inset-0 bg-black/50 z-50 sm:hidden">
      <div className="absolute right-0 top-0 bottom-0 w-80 bg-white p-6 overflow-y-auto rounded-l-2xl shadow-lg animate-slideIn">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
            <Icon name="sliders-horizontal" className="w-5 h-5 text-blue-600" />
            {t("filters")}
          </h3>
          <button
            onClick={() => setShowFilters(false)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label={t("close")}
          >
            <Icon name="x" className="w-5 h-5" />
          </button>
        </div>

        {/* Price Range */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            {t("price_range")}
          </label>
          <div className="space-y-4">
            {["min", "max"].map((key) => (
              <div key={key}>
                <label className="text-xs text-gray-600 mb-1 block">
                  {key === "min" ? t("min_label") : t("max_label")}: PKR{" "}
                  {priceRange[key].toLocaleString()}
                </label>
                <input
                  type="range"
                  min="0"
                  max="100000"
                  step="1000"
                  value={priceRange[key]}
                  onChange={(e) =>
                    setPriceRange((prev: any) => ({
                      ...prev,
                      [key]: parseInt(e.target.value),
                    }))
                  }
                  className="w-full accent-blue-600"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Buttons */}
        <div className="space-y-3">
          <button
            onClick={() => setShowFilters(false)}
            className="w-full px-4 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 flex items-center justify-center gap-2 transition"
          >
            <Icon name="check" className="w-4 h-4" />
            {t("apply_filters")}
          </button>

          <button
            onClick={resetFilters}
            className="w-full px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 flex items-center justify-center gap-2 transition"
          >
            <Icon name="rotate-ccw" className="w-4 h-4" />
            {t("reset_all")}
          </button>
        </div>
      </div>
    </div>
  );
}
