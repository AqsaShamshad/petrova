"use client";

import { useTranslation } from "react-i18next";
import DashboardStats from "./component/DashboardStats";
import RecentBookings from "./component/RecentBookings";

export default function AdminDashboard() {
  const { t } = useTranslation();

  return (
    <div className="p-6 space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-neutral-black">
          {t("admintitle")}
        </h1>
        <p className="text-neutral-gray text-sm mt-1">{t("subtitle")}</p>
      </div>

      {/* Dashboard stats */}
      <DashboardStats />

      {/* Recent bookings section */}
      <div className="mt-8">
        <RecentBookings />
      </div>
    </div>
  );
}
