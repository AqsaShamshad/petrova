"use client";

import Link from "next/link";
import Icon from "@/components/Icon";
import { useTranslation } from "react-i18next";

interface LowStockProduct {
  id: string;
  name: string;
  stock: number;
  price: number;
}

export const LowStockList = ({ products }: { products: LowStockProduct[] }) => {
  const { t } = useTranslation();

  const getStockLabel = (stock: number) => {
    if (stock === 0) return t("outOfStock");
    return t("remaining", { count: stock });
  };

  const getStockColor = (stock: number) => {
    if (stock === 0) return "bg-red-100 text-red-800";
    if (stock < 5) return "bg-orange-100 text-orange-800";
    return "bg-yellow-100 text-yellow-800";
  };

  return (
    <div className="bg-white rounded-lg shadow-sm">
      <div className="p-6 border-b border-gray-200 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">
          {t("low-stock-title")}
        </h2>
        <Link
          href="/seller/products"
          className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1"
        >
          {t("manage")}
          <Icon name="arrow-up-right" className="w-4 h-4" />
        </Link>
      </div>

      <div className="divide-y divide-gray-200">
        {products.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            <Icon
              name="check-circle"
              className="w-12 h-12 text-green-500 mx-auto mb-2"
            />
            <p>{t("allGood")}</p>
          </div>
        ) : (
          products.map((product) => (
            <Link
              key={product.id}
              href="/seller/products"
              className="block p-4 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">{product.name}</p>
                  <p className="text-sm text-gray-600">
                    {t("currency")} {product.price.toLocaleString()}
                  </p>
                </div>
                <span
                  className={`inline-block px-2 py-1 text-xs font-semibold rounded-full ${getStockColor(
                    product.stock
                  )}`}
                >
                  {getStockLabel(product.stock)}
                </span>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
};
