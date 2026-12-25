"use client";

import Link from "next/link";
import Icon from "@/components/Icon";
import dynamicIconImports from "lucide-react/dynamicIconImports";
import { useTranslation } from "react-i18next";

export const QuickActions = () => {
  const { t } = useTranslation();

  const actions = [
    {
      href: "/seller/products",
      icon: "package",
      title: t("addProduct"),
      subtitle: t("listNew"),
      color: "blue",
    },
    {
      href: "/seller/orders",
      icon: "eye",
      title: t("viewOrders"),
      subtitle: t("manageOrders"),
      color: "purple",
    },
    {
      href: "/seller/products",
      icon: "trending-up",
      title: t("updateStock"),
      subtitle: t("restockItems"),
      color: "green",
    },
    {
      href: "/shop",
      icon: "shopping-cart",
      title: t("browseShop"),
      subtitle: t("seeStore"),
      color: "yellow",
    },
  ];

  return (
    <div className="mt-8 bg-white rounded-lg shadow-sm p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">
        {t("quick-title")}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {actions.map((action) => (
          <Link
            key={action.title}
            href={action.href}
            className={`flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg transition-all hover:border-${action.color}-500 hover:bg-${action.color}-50`}
          >
            <div className={`p-2 bg-${action.color}-100 rounded-lg`}>
              <Icon
                name={action.icon as keyof typeof dynamicIconImports}
                className={`w-5 h-5 text-${action.color}-600`}
              />
            </div>
            <div>
              <p className="font-medium text-gray-900">{action.title}</p>
              <p className="text-xs text-gray-500">{action.subtitle}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
