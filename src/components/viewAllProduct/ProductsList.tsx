import { ProductCard, ProductCardSkeleton } from "@/components/products/ProductCard";
import EmptyState from "./EmptyState";

export default function ProductsList({ products, loading, viewMode, resetFilters }: any) {
  if (loading) {
    return (
      <div className={viewMode === "grid" ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-4"}>
        {[...Array(9)].map((_, i) => <ProductCardSkeleton key={i} />)}
      </div>
    );
  }

  if (products.length === 0) return <EmptyState onReset={resetFilters} />;

  return (
    <div className={viewMode === "grid" ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-4"}>
      {products.map((p: any) => <ProductCard key={p.id} {...p} />)}
    </div>
  );
}
