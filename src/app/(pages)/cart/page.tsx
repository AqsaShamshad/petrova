"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import Icon from "@/components/Icon";
import CartEmpty from "@/components/cart/CartEmpty";
import CartList from "@/components/cart/CartList";
import CheckoutForm from "@/components/cart/CheckoutForm";
import CartSummary from "@/components/cart/CartSummary";
import toast from "react-hot-toast";

interface CartItem {
  id: string;
  quantity: number;
  product: {
    id: string;
    name: string;
    price: number;
    image: string;
    stock: number;
  };
}

export default function CartPage() {
  const { t } = useTranslation();
  const router = useRouter();

  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCheckout, setShowCheckout] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Shipping form state
  const [shippingName, setShippingName] = useState("");
  const [shippingPhone, setShippingPhone] = useState("");
  const [shippingAddress, setShippingAddress] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const res = await fetch("/api/shop/cart");
      if (res.ok) {
        const data = await res.json();
        setCartItems(data);
      }
    } catch (error) {
      console.error("Error fetching cart:", error);
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (itemId: string, newQuantity: number) => {
    if (newQuantity < 1) return;
    try {
      const res = await fetch(`/api/shop/cart/${itemId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quantity: newQuantity }),
      });
      if (res.ok) fetchCart();
    } catch (error) {
      console.error("Error updating quantity:", error);
    }
  };

  const removeItem = async (itemId: string) => {
    if (!confirm(t("confirm_remove_item"))) return;
    try {
      const res = await fetch(`/api/shop/cart/${itemId}`, { method: "DELETE" });
      if (res.ok) fetchCart();
    } catch (error) {
      console.error("Error removing item:", error);
    }
  };

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/shop/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          shippingName,
          shippingPhone,
          shippingAddress,
          notes,
        }),
      });
      if (res.ok) {
        const order = await res.json();
        toast.success(t("order_success"));
        router.push(`/dashboard/orders/${order.id}`);
      }
    } catch (error) {
      console.error("Error placing order:", error);
    } finally {
      setSubmitting(false);
    }
  };

  const total = cartItems.reduce(
    (sum, item) => sum + parseFloat(item.product.price.toString()) * item.quantity,
    0
  );
  const shippingFee = total > 5000 ? 0 : 200;
  const finalTotal = total + shippingFee;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (cartItems.length === 0) return <CartEmpty />;

  return (
    <div className="min-h-screen bg-neutral-light">
      {/* Header */}
      <div className="bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold">
              {t("shopping_cart")}
            </h1>
            <p className="text-neutral-gray mt-1">
              {t("cart_items", { count: cartItems.length })}
            </p>
          </div>
          <Link
            href="/products"
            className="hidden sm:flex items-center gap-2 px-4 py-2 text-primary font-medium"
          >
            <Icon name="arrow-left" className="w-4 h-4" /> {t("continue_shopping")}
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {!showCheckout ? (
            <CartList
              items={cartItems}
              onRemove={removeItem}
              onUpdateQuantity={updateQuantity}
            />
          ) : (
            <CheckoutForm
              submitting={submitting}
              shippingName={shippingName}
              shippingPhone={shippingPhone}
              shippingAddress={shippingAddress}
              notes={notes}
              onChange={{
                name: setShippingName,
                phone: setShippingPhone,
                address: setShippingAddress,
                notes: setNotes,
              }}
              onSubmit={handleCheckout}
              onBack={() => setShowCheckout(false)}
            />
          )}
        </div>

        <CartSummary
          cartItems={cartItems}
          total={total}
          shippingFee={shippingFee}
          finalTotal={finalTotal}
          showCheckout={showCheckout}
          onCheckout={() => setShowCheckout(true)}
        />
      </div>
    </div>
  );
}
