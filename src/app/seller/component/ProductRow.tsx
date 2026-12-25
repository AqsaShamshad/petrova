"use client";

import Icon from "@/components/Icon";
import { useTranslation } from "react-i18next";

export interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  isActive: boolean;
  category: { id: string; name: string };
}

interface ProductRowProps {
  product: Product;
  onEdit: () => void;
  onDelete: () => void;
  refresh: () => void;
}

export default function ProductRow({ product, onEdit, onDelete, refresh }: ProductRowProps) {
  const { t } = useTranslation();

  const toggleActive = async () => {
    try {
      await fetch(`/api/shop/seller/products/${product.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...product, isActive: !product.isActive }),
      });
      refresh();
    } catch (e) {
      console.error("Error toggling product:", e);
    }
  };

  const handleDelete = async () => {
    if (!confirm(t("products.confirm_delete"))) return;
    await fetch(`/api/shop/seller/products/${product.id}`, { method: "DELETE" });
    onDelete();
  };

  return (
    <tr>
      <td className="px-6 py-4 text-sm font-medium text-gray-900">{product.name}</td>
      <td className="px-6 py-4 text-sm text-gray-900">
        {t("currency")} {product.price.toLocaleString()}
      </td>
      <td className="px-6 py-4 text-sm text-gray-900">{product.stock}</td>
      <td className="px-6 py-4">
        <button
          onClick={toggleActive}
          className={`px-2 py-1 rounded-full text-xs ${
            product.isActive ? "bg-green-100 text-green-700" : "bg-gray-200 text-gray-700"
          }`}
        >
          {product.isActive ? t("active") : t("inactive")}
        </button>
      </td>
      <td className="px-6 py-4 text-left">
        <button onClick={onEdit} className="text-blue-600 hover:text-blue-900 mr-3" title={t("edit")}>
          <Icon name="file-edit" className="w-4 h-4" />
        </button>
        <button onClick={handleDelete} className="text-red-600 hover:text-red-900" title={t("delete")}>
          <Icon name="trash-2" className="w-4 h-4" />
        </button>
      </td>
    </tr>
  );
}
