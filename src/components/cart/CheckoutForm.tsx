"use client";

import { useTranslation } from "react-i18next";
import Icon from "@/components/Icon";

interface Props {
  submitting: boolean;
  shippingName: string;
  shippingPhone: string;
  shippingAddress: string;
  notes: string;
  onChange: {
    name: (v: string) => void;
    phone: (v: string) => void;
    address: (v: string) => void;
    notes: (v: string) => void;
  };
  onSubmit: (e: React.FormEvent) => void;
  onBack: () => void;
}

export default function CheckoutForm({
  submitting,
  shippingName,
  shippingPhone,
  shippingAddress,
  notes,
  onChange,
  onSubmit,
  onBack,
}: Props) {
  const { t } = useTranslation();

  return (
    <div className="bg-white rounded-xl shadow-sm border border-neutral-light overflow-hidden">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
            <Icon name="truck" className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-neutral-black">
              {t("shipping_information")}
            </h2>
            <p className="text-neutral-gray text-sm">
              {t("enter_delivery_details")}
            </p>
          </div>
        </div>

        <form onSubmit={onSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold mb-2">
                {t("full_name")} *
              </label>
              <input
                type="text"
                value={shippingName}
                onChange={(e) => onChange.name(e.target.value)}
                required
                className="w-full px-4 py-3 border border-neutral-light rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                placeholder={t("placeholder_full_name")}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                {t("phone_number")} *
              </label>
              <input
                type="tel"
                value={shippingPhone}
                onChange={(e) => onChange.phone(e.target.value)}
                required
                className="w-full px-4 py-3 border border-neutral-light rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                placeholder={t("placeholder_phone")}
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold mb-2">
                {t("delivery_address")} *
              </label>
              <textarea
                value={shippingAddress}
                onChange={(e) => onChange.address(e.target.value)}
                required
                rows={3}
                className="w-full px-4 py-3 border border-neutral-light rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
                placeholder={t("placeholder_address")}
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold mb-2">
                {t("order_notes")} ({t("optional")})
              </label>
              <textarea
                value={notes}
                onChange={(e) => onChange.notes(e.target.value)}
                rows={2}
                className="w-full px-4 py-3 border border-neutral-light rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
                placeholder={t("placeholder_notes")}
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button
              type="button"
              onClick={onBack}
              className="flex-1 px-6 py-3 border-2 border-neutral-light text-neutral-charcoal font-medium rounded-lg hover:bg-neutral-light transition-colors"
            >
              {t("back_to_cart")}
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark disabled:opacity-50 transition-all flex items-center justify-center gap-2"
            >
              {submitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  {t("processing")}
                </>
              ) : (
                <>
                  <Icon name="credit-card" className="w-4 h-4" />
                  {t("place_order_cod")}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
