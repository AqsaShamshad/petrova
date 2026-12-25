"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import Icon from "@/components/Icon";
import QuantitySelector from "./QuantitySelector";
import OutOfStock from "./OutOfStock";
import toast from "react-hot-toast";

export default function ProductInfo({ product }: any) {
  const [quantity, setQuantity] = useState(1);
  const [addingToCart, setAddingToCart] = useState(false);
  const router = useRouter();
  const { t } = useTranslation();

  const handleAddToCart = async () => {
    setAddingToCart(true);
    try {
      const res = await fetch("/api/shop/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: product.id, quantity }),
      });
      if (res.ok) router.push("/cart");
    } catch {
      toast.error(t("failed_add_cart"));
    } finally {
      setAddingToCart(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <span
          className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
            product.stock > 0 ? "bg-success/10 text-success" : "bg-error/10 text-error"
          }`}
        >
          {product.stock > 0 ? t("in_stock") : t("out_of_stock")}
        </span>
        <h1 className="text-3xl lg:text-4xl font-bold text-neutral-black mt-3">
          {product.name}
        </h1>
        <p className="text-4xl font-bold text-primary mt-4">
          PKR {parseFloat(product.price).toLocaleString()}
        </p>
      </div>

      <div className="prose prose-lg max-w-none">
        <h3 className="text-lg font-semibold text-neutral-charcoal mb-3">
          {t("description")}
        </h3>
        <p className="text-neutral-charcoal leading-relaxed whitespace-pre-line">
          {product.description}
        </p>
      </div>

      {product.stock > 0 ? (
        <div className="space-y-4 pt-4">
          <QuantitySelector
            quantity={quantity}
            setQuantity={setQuantity}
            max={product.stock}
          />
          <button
            onClick={handleAddToCart}
            disabled={addingToCart}
            className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark disabled:opacity-50 transition-all"
          >
            {addingToCart ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                {t("adding")}
              </>
            ) : (
              <>
                <Icon name="shopping-cart" className="w-5 h-5" />
                {t("add_to_cart")}
              </>
            )}
          </button>
        </div>
      ) : (
        <OutOfStock />
      )}

      <div className="border-t border-neutral-light pt-6 grid grid-cols-2 gap-4 text-sm">
        <div className="flex items-center gap-2">
          <Icon name="truck" className="w-4 h-4 text-accent-teal" />
          <span>{t("free_shipping")}</span>
        </div>
        <div className="flex items-center gap-2">
          <Icon name="shield-check" className="w-4 h-4 text-accent-teal" />
          <span>{t("warranty")}</span>
        </div>
        <div className="flex items-center gap-2">
          <Icon name="refresh-ccw" className="w-4 h-4 text-accent-teal" />
          <span>{t("returns")}</span>
        </div>
        <div className="flex items-center gap-2">
          <Icon name="credit-card" className="w-4 h-4 text-accent-teal" />
          <span>{t("secure_payment")}</span>
        </div>
      </div>
    </div>
  );
}
