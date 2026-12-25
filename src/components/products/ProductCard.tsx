// components/ProductCard.tsx
"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Icon from "../Icon";
import toast from "react-hot-toast";

interface ProductCardProps {
  id: string;
  name: string;
  description: string;
  price: number | string;
  image?: string | null;
  stock: number;
  isActive?: boolean;
  showAddToCart?: boolean;
  onAddToCart?: (productId: string) => void;
}

export function ProductCard({
  id,
  name,
  description,
  price,
  image,
  stock,
  isActive = true,
  showAddToCart = true,
  onAddToCart,
}: ProductCardProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [imageError, setImageError] = useState(false);
  const router = useRouter();

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent card click navigation
    e.preventDefault();

    if (stock === 0 || isLoading) return;

    setIsLoading(true);

    if (onAddToCart) {
      onAddToCart(id);
      setIsLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/shop/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: id, quantity: 1 }),
      });

      if (res.ok) {
        toast.success("Added to cart!");
      } else {
        const data = await res.json();
        toast.error(data.error || "Failed to add to cart. Please login first.");
      }
    } catch (error) {
      console.error("Error adding to cart:", error);
      toast.error("Failed to add to cart");
    } finally {
      setIsLoading(false);
    }
  };

  const formatPrice = (price: number | string) => {
    const numPrice = typeof price === "string" ? parseFloat(price) : price;
    return numPrice.toLocaleString();
  };

  const handleCardClick = () => {
    router.push(`/shop/${id}`);
  };

  return (
    <div
      onClick={handleCardClick}
      className="group w-full max-w-xs bg-white rounded-xl shadow-md flex flex-col items-center hover:shadow-lg transition-shadow duration-300 border border-gray-100 h-full cursor-pointer"
    >
      {/* Image Section */}
      <div className="relative w-full h-24 md:h-56 mb-1 md:mb-4 bg-gradient-to-br from-gray-100 to-gray-50 rounded-lg overflow-hidden">
        {image && !imageError ? (
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="flex items-center justify-center h-full">
            <Icon name="package" className="w-12 h-12 text-gray-300" />
          </div>
        )}
      </div>

      <div className="px-2 pb-2 w-full">
        {/* Product Info */}
        <h3 className="text-sm md:text-lg font-semibold text-gray-900 text-center leading-tight mb-1">
          {name}
        </h3>

        {/* Price */}
        <p className="text-sm md:text-base font-bold text-primary-dark text-center mb-2">
          Rs. {formatPrice(price)}
        </p>

        {/* Add to Cart Button */}
        {showAddToCart && isActive && (
          <button
            onClick={handleAddToCart}
            disabled={stock === 0 || isLoading}
            className="w-full border border-primary text-primary text-sm font-medium py-2 rounded-lg hover:bg-green-50 transition-colors focus:outline-none focus:ring-2 focus:ring-green-300 disabled:border-gray-300 disabled:text-gray-300 disabled:cursor-not-allowed"
            aria-label={`Add ${name} to cart`}
          >
            {isLoading ? (
              <div className="flex items-center justify-center gap-2">
                <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                Adding...
              </div>
            ) : stock === 0 ? (
              "Out of Stock"
            ) : (
              "Add to Cart"
            )}
          </button>
        )}
      </div>
    </div>
  );
}

// Skeleton loader for loading state
export function ProductCardSkeleton() {
  return (
    <div className="w-full max-w-xs bg-white rounded-xl shadow-md p-2 md:p-5 flex flex-col items-center border border-gray-100 h-full animate-pulse">
      <div className="w-24 h-24 sm:w-28 sm:h-28 bg-gray-200 rounded-full mb-1 md:mb-4"></div>
      <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
      <div className="h-3 bg-gray-200 rounded w-full mb-1"></div>
      <div className="h-3 bg-gray-200 rounded w-2/3 mb-2"></div>
      <div className="h-4 bg-gray-200 rounded w-20 mb-2"></div>
      <div className="h-8 bg-gray-200 rounded w-full mt-2"></div>
    </div>
  );
}
