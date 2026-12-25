"use client";

import Link from "next/link";
import Icon from "@/components/Icon";
import { useTranslation } from "react-i18next";

interface RecentOrder {
  id: string;
  orderNumber: string;
  status: string;
  totalAmount: number;
  customerName: string;
  createdAt: string;
  itemCount: number;
}

export const RecentOrders = ({ orders }: { orders: RecentOrder[] }) => {
  const { t } = useTranslation();

  const getStatusColor = (status: string) => {
    switch (status) {
      case "PENDING":
        return "bg-yellow-100 text-yellow-800";
      case "CONFIRMED":
        return "bg-blue-100 text-blue-800";
      case "SHIPPED":
        return "bg-purple-100 text-purple-800";
      case "DELIVERED":
        return "bg-green-100 text-green-800";
      case "CANCELLED":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm">
      <div className="p-6 border-b border-gray-200 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">
          {t("title")}
        </h2>
        <Link
          href="/seller/orders"
          className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1"
        >
          {t("viewAll")}
          <Icon name="arrow-up-right" className="w-4 h-4" />
        </Link>
      </div>

      <div className="divide-y divide-gray-200">
        {orders.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            {t("noOrders")}
          </div>
        ) : (
          orders.map((order) => (
            <Link
              key={order.id}
              href={`/seller/orders`}
              className="block p-4 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="font-medium text-gray-900">
                    #{order.orderNumber}
                  </p>
                  <p className="text-sm text-gray-600">{order.customerName}</p>
                </div>
                <span
                  className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                    order.status
                  )}`}
                >
                  {t(`${order.status.toLowerCase()}`)}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">
                  {order.itemCount}{" "}
                  {order.itemCount === 1
                    ? t("singleItem")
                    : t("multipleItems")}
                </span>
                <span className="font-semibold text-blue-600">
                  {t("currency")} {order.totalAmount.toLocaleString()}
                </span>
              </div>
              <p className="text-xs text-gray-400 mt-1">
                {new Date(order.createdAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </Link>
          ))
        )}
      </div>
    </div>
  );
};
