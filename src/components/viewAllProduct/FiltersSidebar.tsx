"use client";

import { useTranslation } from "react-i18next";
import Icon from "@/components/Icon";

export default function FiltersSidebar({
  categories,
  selectedCategory,
  setSelectedCategory,
  priceRange,
  setPriceRange,
  resetFilters,
}: any) {
  const { t } = useTranslation();

  return (
    <aside className="hidden lg:block lg:col-span-1">
      <div className="bg-white rounded-xl shadow-sm p-6 sticky top-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-gray-900 flex items-center gap-2">
            <Icon name="sliders-horizontal" className="w-5 h-5 text-blue-600" />
            {t("filters")}
          </h3>
          <button
            onClick={resetFilters}
            className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1"
          >
            <Icon name="rotate-ccw" className="w-4 h-4" />
            {t("reset")}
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

        {/* Categories */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            {t("categories")}
          </label>
          <div className="space-y-2">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                selectedCategory === "all"
                  ? "bg-blue-50 text-blue-600 font-medium"
                  : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              {t("all_products")}
            </button>
            {categories.map((c: any) => (
              <button
                key={c.id}
                onClick={() => setSelectedCategory(c.id)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                  selectedCategory === c.id
                    ? "bg-blue-50 text-blue-600 font-medium"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}
