"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import Icon from "@/components/Icon";
import { useTranslation } from "react-i18next";
import dynamicIconImports from "lucide-react/dynamicIconImports";

interface Stat {
  id: string;
  title: string;
  value: number;
  icon: string;
  color: string;
}

const DashboardStats = () => {
  const { t } = useTranslation();
  const [stats, setStats] = useState<Stat[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const fetchStats = async () => {
      try {
        const res = await axios.get("/api/admin/stats");
        const data = res.data;

        if (isMounted && data) {
          const formattedStats: Stat[] = [
            {
              id: "1",
              title: t("totalUsers"),
              value: data.totalUsers,
              icon: "users",
              color: "blue",
            },
            {
              id: "2",
              title: t("totalDoctors"),
              value: data.totalDoctors,
              icon: "user-md",
              color: "teal",
            },
            {
              id: "3",
              title: t("verifiedDoctors"),
              value: data.verifiedDoctors,
              icon: "check-circle",
              color: "emerald",
            },
            {
              id: "4",
              title: t("totalBookings"),
              value: data.totalBookings,
              icon: "calendar",
              color: "violet",
            },
            {
              id: "5",
              title: t("pendingDoctors"),
              value: data.pendingDoctors,
              icon: "clock",
              color: "orange",
            },
          ];

          setStats(formattedStats);
        }
      } catch (error) {
        console.error("Failed to fetch dashboard stats:", error);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchStats();

    return () => {
      isMounted = false;
    };
  }, [t]);

  // 🌀 Loading Skeleton
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="animate-pulse bg-neutral-100 h-28 rounded-2xl shadow-sm"
          />
        ))}
      </div>
    );
  }

  // 🚫 No Stats
  if (stats.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-10 text-center border border-neutral-200 rounded-2xl bg-neutral-white shadow-sm">
        <Icon name="bar-chart-2" size={26} className="text-neutral-gray" />
        <p className="mt-2 text-neutral-gray text-sm font-medium">
          {t("noStats")}
        </p>
      </div>
    );
  }

  // ✅ Stats UI
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      {stats.map((stat) => (
        <div
          key={stat.id}
          className="group bg-white border border-neutral-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300 flex items-center justify-between hover:-translate-y-1"
        >
          <div>
            <h3 className="text-sm text-neutral-gray font-medium mb-1">
              {stat.title}
            </h3>
            <p className="text-3xl font-semibold text-neutral-black">
              {stat.value.toLocaleString()}
            </p>
          </div>

          <div
            className={`p-3 rounded-xl bg-${stat.color}-100 text-${stat.color}-600 transition-transform duration-300 group-hover:scale-110`}
          >
            <Icon name={stat.icon as keyof typeof dynamicIconImports} size={22} />
          </div>
        </div>
      ))}
    </div>
  );
};

export default DashboardStats;
