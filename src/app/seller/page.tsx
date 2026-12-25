"use client";

import { useEffect, useState } from "react";
import { DashboardStatsGrid } from "./component/dashboard/DashboardStatsGrid";
import { RecentOrders } from "./component/dashboard/RecentOrders";
import { LowStockList } from "./component/dashboard/LowStockList";
import { QuickActions } from "./component/dashboard/QuickActions";
import { useTranslation } from "react-i18next";

interface DashboardStats {
  totalProducts: number;
  activeProducts: number;
  lowStockProducts: number;
  totalOrders: number;
  pendingOrders: number;
  completedOrders: number;
  totalRevenue: number;
  monthlyRevenue: number;
}

interface RecentOrder {
  id: string;
  orderNumber: string;
  status: string;
  totalAmount: number;
  customerName: string;
  createdAt: string;
  itemCount: number;
}

interface LowStockProduct {
  id: string;
  name: string;
  stock: number;
  price: number;
}

export default function SellerDashboard() {
  const { t } = useTranslation();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recentOrders, setRecentOrders] = useState<RecentOrder[]>([]);
  const [lowStockProducts, setLowStockProducts] = useState<LowStockProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [productsRes, ordersRes] = await Promise.all([
        fetch("/api/shop/seller/products"),
        fetch("/api/shop/seller/orders"),
      ]);

      const products = await productsRes.json();
      const orders = await ordersRes.json();

      const activeProducts = products.filter((p: any) => p.isActive).length;
      const lowStock = products.filter((p: any) => p.stock < 10);

      const pendingOrders = orders.filter((o: any) => o.status === "PENDING").length;
      const completedOrders = orders.filter((o: any) => o.status === "DELIVERED").length;

      const totalRevenue = orders
        .filter((o: any) => o.status !== "CANCELLED")
        .reduce((sum: number, order: any) => sum + parseFloat(order.totalAmount), 0);

      const currentMonth = new Date().getMonth();
      const monthlyRevenue = orders
        .filter((o: any) => {
          const orderMonth = new Date(o.createdAt).getMonth();
          return orderMonth === currentMonth && o.status !== "CANCELLED";
        })
        .reduce((sum: number, order: any) => sum + parseFloat(order.totalAmount), 0);

      const recent = orders
        .sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        .slice(0, 5)
        .map((order: any) => ({
          id: order.id,
          orderNumber: order.orderNumber,
          status: order.status,
          totalAmount: parseFloat(order.totalAmount),
          customerName: order.shippingName,
          createdAt: order.createdAt,
          itemCount: order.items.length,
        }));

      setStats({
        totalProducts: products.length,
        activeProducts,
        lowStockProducts: lowStock.length,
        totalOrders: orders.length,
        pendingOrders,
        completedOrders,
        totalRevenue,
        monthlyRevenue,
      });

      setRecentOrders(recent);
      setLowStockProducts(
        lowStock.slice(0, 5).map((p: any) => ({
          id: p.id,
          name: p.name,
          stock: p.stock,
          price: parseFloat(p.price),
        }))
      );
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading || !stats) return <h1>{t("loading")}</h1>;
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{t("sellertitle")}</h1>
          <p className="text-gray-600">{t("subtitle")}</p>
        </div>

        <DashboardStatsGrid stats={stats} />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <RecentOrders orders={recentOrders} />
          <LowStockList products={lowStockProducts} />
        </div>
        <QuickActions />
      </div>
    </div>
  );
}
