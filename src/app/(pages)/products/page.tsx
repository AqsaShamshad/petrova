"use client";

import { useState, useEffect } from "react";
import { ProductCard, ProductCardSkeleton } from "@/components/products/ProductCard";
import Icon from "@/components/Icon";
import ProductsHeader from "@/components/viewAllProduct/ProductsHeader";
import ProductsToolbar from "@/components/viewAllProduct/ProductsToolbar";
import MobileFilters from "@/components/viewAllProduct/MobileFilters";
import FiltersSidebar from "@/components/viewAllProduct/FiltersSidebar";
import ProductsList from "@/components/viewAllProduct/ProductsList";
import EmptyState from "@/components/viewAllProduct/EmptyState";


interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  stock: number;
  isActive: boolean;
  category: { id: string; name: string };
  seller: { id: string; name: string; shopName: string };
}

interface Category {
  id: string;
  name: string;
}

type SortOption = "newest" | "price-low" | "price-high" | "name";
type ViewMode = "grid" | "list";

export default function AllProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState({ min: 0, max: 100000 });

  useEffect(() => {
    fetchCategories();
    fetchProducts();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await fetch("/api/categories");
      if (res.ok) setCategories(await res.json());
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/shop/products?limit=100");
      if (res.ok) {
        const data = await res.json();
        setProducts(data.products);
      }
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  // Filtering
  const filteredProducts = products
    .filter((p) => {
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
      const matchCategory = selectedCategory === "all" || p.category.id === selectedCategory;
      const matchPrice = p.price >= priceRange.min && p.price <= priceRange.max;
      return p.isActive && matchSearch && matchCategory && matchPrice;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "price-low": return a.price - b.price;
        case "price-high": return b.price - a.price;
        case "name": return a.name.localeCompare(b.name);
        default: return 0;
      }
    });

  const resetFilters = () => {
    setSearch("");
    setSelectedCategory("all");
    setSortBy("newest");
    setPriceRange({ min: 0, max: 100000 });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        <ProductsHeader />
        <ProductsToolbar
          search={search}
          setSearch={setSearch}
          sortBy={sortBy}
          setSortBy={setSortBy}
          viewMode={viewMode}
          setViewMode={setViewMode}
          showFilters={showFilters}
          setShowFilters={setShowFilters}
          categories={categories}
          products={products}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />

        {/* Mobile Filters */}
        {showFilters && (
          <MobileFilters
            priceRange={priceRange}
            setPriceRange={setPriceRange}
            resetFilters={resetFilters}
            setShowFilters={setShowFilters}
          />
        )}

        <div className="hidden sm:block lg:grid lg:grid-cols-[1fr_3fr] lg:gap-6">
          <FiltersSidebar
            categories={categories}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            priceRange={priceRange}
            setPriceRange={setPriceRange}
            resetFilters={resetFilters}
          />
          <ProductsList
            products={filteredProducts}
            loading={loading}
            viewMode={viewMode}
            resetFilters={resetFilters}
          />
        </div>

        {/* Mobile list */}
        <div className="sm:hidden">
          {loading ? (
            <div className="grid grid-cols-1 gap-6">
              {[...Array(6)].map((_, i) => <ProductCardSkeleton key={i} />)}
            </div>
          ) : filteredProducts.length === 0 ? (
            <EmptyState onReset={resetFilters} />
          ) : (
            <div className="grid grid-cols-1 gap-6">
              {filteredProducts.map((p) => <ProductCard key={p.id} {...p} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
