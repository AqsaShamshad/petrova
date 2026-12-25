"use client";

import { useTranslation } from "react-i18next";
import Icon from "@/components/Icon";

interface Props {
  cartItems: any[];
  total: number;
  shippingFee: number;
  finalTotal: number;
  showCheckout: boolean;
  onCheckout: () => void;
}

export default function CartSummary({
  cartItems,
  total,
  shippingFee,
  finalTotal,
  showCheckout,
  onCheckout,
}: Props) {
  const { t } = useTranslation();

  return (
    <div className="bg-white rounded-xl shadow-sm border border-neutral-light sticky top-8">
      <div className="p-6">
        <h3 className="text-lg font-bold text-neutral-black mb-6">
          {t("order_summary")}
        </h3>

        <div className="space-y-4">
          <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-start text-sm"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-neutral-charcoal font-medium line-clamp-1">
                    {item.product.name}
                  </p>
                  <p className="text-neutral-gray">
                    {t("quantity")}: {item.quantity}
                  </p>
                </div>
                <span className="font-semibold text-neutral-charcoal ml-4 flex-shrink-0">
                  {t("price_with_currency", {
                    price: (
                      parseFloat(item.product.price.toString()) * item.quantity
                    ).toLocaleString(),
                  })}
                </span>
              </div>
            ))}
          </div>

          {/* Divider */}
          <div className="border-t border-neutral-light pt-4">
            <div className="space-y-2">
              <div className="flex justify-between text-neutral-charcoal">
                <span>{t("subtotal")}</span>
                <span className="font-medium">
                  {t("price_with_currency", { price: total.toLocaleString() })}
                </span>
              </div>

              <div className="flex justify-between text-neutral-charcoal">
                <span>{t("shipping")}</span>
                <span className="font-medium">
                  {shippingFee === 0 ? (
                    <span className="text-success">{t("free")}</span>
                  ) : (
                    t("price_with_currency", {
                      price: shippingFee.toLocaleString(),
                    })
                  )}
                </span>
              </div>

              {shippingFee > 0 && total < 5000 && (
                <p className="text-xs text-accent-teal">
                  {t("free_shipping_hint", {
                    amount: (5000 - total).toLocaleString(),
                  })}
                </p>
              )}
            </div>

            <div className="border-t border-neutral-light mt-4 pt-4">
              <div className="flex justify-between items-center text-lg font-bold text-neutral-black">
                <span>{t("total")}</span>
                <span className="text-primary">
                  {t("price_with_currency", {
                    price: finalTotal.toLocaleString(),
                  })}
                </span>
              </div>
            </div>
          </div>
        </div>

        {!showCheckout && (
          <button
            onClick={onCheckout}
            className="w-full mt-6 px-6 py-4 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition-all duration-200 shadow-sm hover:shadow-md flex items-center justify-center gap-2"
          >
            <Icon name="lock" className="w-4 h-4" />
            {t("proceed_to_checkout")}
          </button>
        )}

        {/* Trust Badges */}
        <div className="mt-6 pt-6 border-t border-neutral-light">
          <div className="grid grid-cols-3 gap-4 text-center text-xs text-neutral-gray">
            <div className="flex flex-col items-center gap-1">
              <Icon name="shield-check" className="w-4 h-4 text-accent-teal" />
              <span>{t("secure")}</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <Icon name="refresh-ccw" className="w-4 h-4 text-accent-teal" />
              <span>{t("easy_returns")}</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <Icon name="help-circle" className="w-4 h-4 text-accent-teal" />
              <span>{t("support")}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
