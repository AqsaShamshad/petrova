"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import Icon from "@/components/Icon";
import Link from "next/link";
import Breadcrumb from "@/components/shop/Breadcrumb";
import ProductImages from "@/components/shop/ProductImages";
import ProductInfo from "@/components/shop/ProductInfo";

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  image: string;
  images: string[];
  seller: {
    id: string;
    name: string;
    shopName: string;
    shopDescription: string;
  };
}

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { t } = useTranslation();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProduct();
  }, [params.id]);

  const fetchProduct = async () => {
    try {
      const res = await fetch(`/api/shop/products/${params.id}`);
      if (res.ok) {
        const data = await res.json();
        setProduct(data);
      }
    } catch (error) {
      console.error("Error fetching product:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-light">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary"></div>
          <p className="text-neutral-charcoal">{t("loading_product")}</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-neutral-light flex items-center justify-center">
        <div className="text-center">
          <Icon name="alert-circle" className="w-16 h-16 text-error mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-neutral-charcoal mb-2">
            {t("product_not_found")}
          </h2>
          <p className="text-neutral-gray mb-6">
            {t("product_not_exist")}
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-medium rounded-lg hover:bg-primary-dark transition-colors"
          >
            <Icon name="arrow-left" className="w-4 h-4" />
            {t("back_to_shop")}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-light">
      <Breadcrumb name={product.name} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
        <ProductImages product={product} />
        <ProductInfo product={product} />
      </div>
    </div>
  );
}
