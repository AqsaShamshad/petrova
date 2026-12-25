"use client";

import Icon from "@/components/Icon";
import { useTranslation } from "react-i18next";

export default function ProductsToolbar({
  search,
  setSearch,
  sortBy,
  setSortBy,
  viewMode,
  setViewMode,
  showFilters,
  setShowFilters,
  categories,
  products,
  selectedCategory,
  setSelectedCategory,
}: any) {
  const { t } = useTranslation();

  return (
    <div className="bg-white rounded-xl shadow-sm p-4 mb-6 space-y-4">
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search */}
        <div className="relative flex-1">
          <Icon
            name="search"
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5"
          />
          <input
            type="text"
            placeholder={t("search_placeholder")}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Sort */}
        {/* <div className="relative w-full sm:w-48">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full px-4 py-2.5 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white cursor-pointer"
          >
            <option value="newest">{t("sort_newest")}</option>
            <option value="price-low">{t("sort_price_low")}</option>
            <option value="price-high">{t("sort_price_high")}</option>
            <option value="name">{t("sort_name")}</option>
          </select>
          <Icon
            name="chevron-down"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5"
          />
        </div> */}

        {/* Mobile Filter Button */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center justify-center gap-2 px-4 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 sm:hidden"
        >
          <Icon name="sliders-horizontal" className="w-5 h-5" />
          {t("filters")}
        </button>

        {/* View Mode */}
        {/* <div className="hidden sm:flex items-center gap-1 border border-gray-300 rounded-lg p-1">
          <button
            onClick={() => setViewMode("grid")}
            className={`p-2 rounded ${
              viewMode === "grid"
                ? "bg-blue-600 text-white"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            <Icon name="grid-3x3" className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={`p-2 rounded ${
              viewMode === "list"
                ? "bg-blue-600 text-white"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            <Icon name="list" className="w-4 h-4" />
          </button>
        </div> */}
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setSelectedCategory("all")}
          className={`px-4 py-1.5 rounded-full text-sm font-medium ${
            selectedCategory === "all"
              ? "bg-blue-600 text-white"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          {t("category_all")} ({products.length})
        </button>
        {categories.map((cat: any) => {
          const count = products.filter(
            (p: any) => p.category.id === cat.id
          ).length;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium ${
                selectedCategory === cat.id
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {cat.name} ({count})
            </button>
          );
        })}
      </div>
    </div>
  );
}
