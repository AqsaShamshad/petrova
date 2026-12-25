"use client";

import { StatCard } from "./StatCard";
import Icon from "@/components/Icon";
import { useTranslation } from "react-i18next";

export const DashboardStatsGrid = ({ stats }: any) => {
  const { t } = useTranslation();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <StatCard
        title={t("totalRevenue")}
        value={`${t("currency")} ${stats.totalRevenue.toLocaleString()}`}
        subtitle={`${t("thisMonth")}: ${t("currency")} ${stats.monthlyRevenue.toLocaleString()}`}
        icon="dollar-sign"
        color="green"
      />

      <StatCard
        title={t("totalOrders")}
        value={stats.totalOrders}
        subtitle={`${stats.pendingOrders} ${t("pending")} · ${stats.completedOrders} ${t("completed")}`}
        icon="shopping-cart"
        color="blue"
      />

      <StatCard
        title={t("products")}
        value={stats.totalProducts}
        subtitle={`${stats.activeProducts} ${t("active")} · ${
          stats.totalProducts - stats.activeProducts
        } ${t("inactive")}`}
        icon="package"
        color="purple"
        href="/seller/products"
      />

      <StatCard
        title={t("lowStock")}
        value={stats.lowStockProducts}
        subtitle={t("restock")}
        icon="alert-circle"
        color="red"
      />
    </div>
  );
};
