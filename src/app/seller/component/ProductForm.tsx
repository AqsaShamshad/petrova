"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";

export interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  isActive: boolean;
  category: { id: string; name: string };
  image?: string;
}

interface ProductFormProps {
  product?: Product | null;
  onCancel: () => void;
  onSuccess: () => void;
}

export default function ProductForm({ product, onCancel, onSuccess }: ProductFormProps) {
  const { t } = useTranslation();
  const [name, setName] = useState(product?.name || "");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState(product?.price?.toString() || "");
  const [stock, setStock] = useState(product?.stock?.toString() || "");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>(product?.image || "");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string>("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith("image/")) {
        setError(t(" error_invalid_image"));
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        setError(t(" error_large_image"));
        return;
      }

      setImageFile(file);
      setPreview(URL.createObjectURL(file));
      setError("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      if (!name.trim() || !description.trim() || !price || !stock) {
        setError(t(" error_fill_fields"));
        return;
      }

      if (parseFloat(price) <= 0) {
        setError(t(" error_price_positive"));
        return;
      }

      if (parseInt(stock) < 0) {
        setError(t(" error_stock_nonnegative"));
        return;
      }

      const formData = new FormData();
      formData.append("name", name.trim());
      formData.append("description", description.trim());
      formData.append("price", price);
      formData.append("stock", stock);

      if (imageFile) {
        formData.append("image", imageFile);
      }

      const method = product ? "PUT" : "POST";
      const url = product
        ? `/api/shop/seller/products/${product.id}`
        : "/api/shop/seller/products";

      const res = await fetch(url, { method, body: formData });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || `Failed to ${product ? "update" : "create"} product`);
      }

      onSuccess();
    } catch (error) {
      console.error("Product save error:", error);
      setError(error instanceof Error ? error.message : "Error saving product");
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancel = () => {
    if (preview && preview.startsWith("blob:")) {
      URL.revokeObjectURL(preview);
    }
    onCancel();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-lg w-full p-6 shadow-lg max-h-[90vh] overflow-y-auto">
        <h2 className="text-2xl font-semibold mb-4">
          {product ? t("edit_product") : t("add_product")}
        </h2>

        {error && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {t("product_name")} *
            </label>
            <input
              type="text"
              placeholder={t("product_name")}
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {t("description")} *
            </label>
            <textarea
              placeholder={t("description")}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              rows={3}
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Price + Stock */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t("price")} *
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                placeholder={t("price")}
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t("stock")} *
              </label>
              <input
                type="number"
                min="0"
                placeholder={t("stock")}
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                required
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Image Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {t("product_image")} {!product && t("optional")}
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="w-full text-sm text-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            />
            <p className="text-xs text-gray-500 mt-1">
              {t("supported_formats")}
            </p>

            {preview && (
              <div className="mt-3">
                <p className="text-sm font-medium text-gray-700 mb-1">
                  {t("preview")}:
                </p>
                <img
                  src={preview}
                  alt="Preview"
                  className="w-32 h-32 object-cover rounded-md border"
                />
              </div>
            )}
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 mt-6 pt-4 border-t">
            <button
              type="button"
              onClick={handleCancel}
              disabled={submitting}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50"
            >
              {t("cancel")}
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting
                ? t("saving")
                : product
                ? t("update_product")
                : t("create_product")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
