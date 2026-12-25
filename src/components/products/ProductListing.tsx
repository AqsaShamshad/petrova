"use client";

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { ProductCard, ProductCardSkeleton } from "./ProductCard";
import { Carousel } from "./Carousel";
import { useBreakpoint } from "@/hooks/useBreakpoint";
import Link from "next/link";
import Icon from "../Icon";

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  stock: number;
  isActive: boolean;
}

interface ProductsResponse {
  products: Product[];
  total: number;
  hasMore: boolean;
}

// Custom hook for fetching products
const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/shop/products?limit=5");
      if (!res.ok) throw new Error(`Failed to fetch products: ${res.status}`);
      const data: ProductsResponse = await res.json();
      setProducts(data.products);
    } catch (err) {
      console.error("Error fetching products:", err);
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return { products, loading, error, refetch: fetchProducts };
};

// Skeleton loader for carousel
const ProductsCarouselSkeleton = () => {
  const breakpoint = useBreakpoint();
  const skeletonCount = breakpoint === "desktop" ? 4 : breakpoint === "tablet" ? 3 : 2;

  return (
    <div className="flex space-x-4 overflow-hidden">
      {[...Array(skeletonCount)].map((_, index) => (
        <div key={index} className="flex-none w-full">
          <ProductCardSkeleton />
        </div>
      ))}
    </div>
  );
};

export default function ProductsListing() {
  const { t } = useTranslation();
  const { products, loading, error, refetch } = useProducts();

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-lg font-semibold text-gray-900 mb-2">
            {t("error_title")}
          </h2>
          <button
            onClick={refetch}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            {t("try_again")}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              {t("featured_title")}
            </h1>
            <p className="text-gray-600 mt-2">{t("featured_subtitle")}</p>
          </div>

          <Link
            href="/products"
            className="mt-4 sm:mt-0 inline-flex items-center text-sm text-primary gap-1"
          >
            {t("view_all")}
            <Icon name="arrow-up-right" className="w-4 h-4" />
          </Link>
        </div>


        {loading ? (
          <ProductsCarouselSkeleton />
        ) : (
          <Carousel
            products={products}
            breakpoints={{
              640: { slidesPerView: 2, spaceBetween: 16 },
              768: { slidesPerView: 3, spaceBetween: 20 },
              1024: { slidesPerView: 4, spaceBetween: 24 },
            }}
          />
        )}
      </div>
    </div>
  );
}
