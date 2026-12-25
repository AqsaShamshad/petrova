"use client";

import { useState } from "react";
import Icon from "@/components/Icon";
import OrderItemsList from "./OrderItemsList";
import OrderStatusBadge from "./OrderStatusBadge";
import { Order } from "../orders/page";
import { useTranslation } from "react-i18next";

interface Props {
  order: Order;
  refresh: () => void;
}

export default function OrderCard({ order, refresh }: Props) {
  const { t } = useTranslation();
  const [expanded, setExpanded] = useState(false);

  const total = order.items.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0
  );

  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              {t("order_number", { number: order.orderNumber })}
            </h3>
            <p className="text-sm text-gray-500 mt-1">
              {new Date(order.createdAt).toLocaleString()}
            </p>
          </div>
          <OrderStatusBadge status={order.status} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div>
            <p className="text-sm text-gray-500">{t("customer")}</p>
            <p className="font-medium">{order.shippingName}</p>
            <p className="text-sm text-gray-600">{order.shippingPhone}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">{t("delivery_address")}</p>
            <p className="text-sm text-gray-900">{order.shippingAddress}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">{t("order_total")}</p>
            <p className="text-lg font-bold text-blue-600">
              PKR {total.toLocaleString()}
            </p>
          </div>
        </div>

        {order.notes && (
          <div className="mb-4">
            <p className="text-sm text-gray-500">{t("notes")}</p>
            <p className="text-sm text-gray-900">{order.notes}</p>
          </div>
        )}

        <div className="flex items-center justify-between">
          <button
            onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-700"
          >
            <Icon
              name={expanded ? "chevrons-up" : "chevron-down"}
              className="w-4 h-4"
            />
            {expanded
              ? t("hide_items")
              : t("show_items", { count: order.items.length })}
          </button>

          <div className="flex gap-2">
            {order.status === "PENDING" && (
              <>
                <button className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700">
                  {t("confirm")}
                </button>
                <button className="px-4 py-2 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700">
                  {t("cancel")}
                </button>
              </>
            )}
            {order.status === "CONFIRMED" && (
              <button className="px-4 py-2 bg-purple-600 text-white text-sm rounded-lg hover:bg-purple-700">
                {t("mark_shipped")}
              </button>
            )}
            {order.status === "SHIPPED" && (
              <button className="px-4 py-2 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700">
                {t("mark_delivered")}
              </button>
            )}
          </div>
        </div>
      </div>

      {expanded && <OrderItemsList items={order.items} />}
    </div>
  );
}

