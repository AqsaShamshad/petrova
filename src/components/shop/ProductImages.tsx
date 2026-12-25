"use client";

import { useState } from "react";
import Image from "next/image";
import Icon from "@/components/Icon";

export default function ProductImages({ product }: any) {
  const [selectedImage, setSelectedImage] = useState(0);
  const mainImage = product.images?.[selectedImage] || product.image;

  return (
    <div className="space-y-4">
      <div className="relative aspect-square bg-white rounded-xl border border-neutral-light overflow-hidden shadow-sm">
        {mainImage ? (
          <Image src={mainImage} alt={product.name} fill className="object-cover" priority />
        ) : (
          <div className="flex items-center justify-center h-full text-neutral-gray">
            <Icon name="image" className="w-16 h-16" />
          </div>
        )}
        {product.stock <= 10 && product.stock > 0 && (
          <div className="absolute top-4 left-4">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-warning text-neutral-black">
              Only {product.stock} left
            </span>
          </div>
        )}
      </div>

      {product.images && product.images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-2">
          {product.images.map((img: string, index: number) => (
            <button
              key={index}
              onClick={() => setSelectedImage(index)}
              className={`flex-shrink-0 relative w-20 h-20 rounded-lg border-2 overflow-hidden transition-all ${
                selectedImage === index
                  ? "border-primary shadow-sm"
                  : "border-neutral-light hover:border-neutral-gray"
              }`}
            >
              <Image src={img} alt={`${product.name} view ${index + 1}`} fill className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
