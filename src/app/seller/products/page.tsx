"use client";

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import Icon from "@/components/Icon";
import ProductForm from "../component/ProductForm";
import ProductTable from "../component/ProductTable";

export interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  isActive: boolean;
  category: { id: string; name: string };
}

export default function SellerProductsPage() {
  const { t } = useTranslation();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const fetchProducts = async () => {
    try {
      const res = await fetch("/api/shop/seller/products");
      if (res.ok) {
        setProducts(await res.json());
      }
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const handleSuccess = () => {
    setShowForm(false);
    setEditingProduct(null);
    fetchProducts();
  };

  if (loading) return <h1>{t("loading")}</h1>;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">{t("my_products")}</h1>
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <Icon name="plus" className="w-5 h-5" />
            {t("add_product")}
          </button>
        </div>

        {showForm && (
          <ProductForm
            product={editingProduct}
            onCancel={() => setShowForm(false)}
            onSuccess={handleSuccess}
          />
        )}

        {products.length > 0 ? (
          <ProductTable
            products={products}
            onEdit={handleEdit}
            onDelete={fetchProducts}
            refresh={fetchProducts}
          />
        ) : (
          <h1>{t("no_products_message")}</h1>
        )}
      </div>
    </div>
  );
}
