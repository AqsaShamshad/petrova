"use client";

import axios from "axios";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

interface Booking {
  id: string;
  doctorName: string;
  ownerName: string;
  date: string;
  status: string;
}

const RecentBookings = () => {
  const { t } = useTranslation();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await axios.get("/api/admin/bookings");
        const formatted = (res.data || []).map((b: any) => ({
          id: b.id,
          doctorName: b.doctor?.name || t("unknown"),
          ownerName: b.owner?.name || "—",
          date: b.slotStart,
          status: b.status || "UNKNOWN",
        }));
        setBookings(formatted);
      } catch (error) {
        console.error("Error fetching bookings:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [t]);

  // 🌀 Loading Skeleton
  if (loading) {
    return (
      <div className="bg-white border border-neutral-200 rounded-2xl shadow-sm p-5">
        <h2 className="text-lg font-semibold mb-5 text-neutral-black">
          {t("recentBooking")}
        </h2>
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="animate-pulse h-8 bg-neutral-100 rounded-md" />
          ))}
        </div>
      </div>
    );
  }

  // 🚫 No Bookings
  if (bookings.length === 0) {
    return (
      <div className="bg-white border border-neutral-200 rounded-2xl shadow-sm p-6 text-center">
        <h2 className="text-lg font-semibold text-neutral-black mb-3">
          {t("title")}
        </h2>
        <p className="text-neutral-gray text-sm">{t("noBookings")}</p>
      </div>
    );
  }

  // ✅ Enhanced Responsive UI
  return (
    <div className="bg-white border border-neutral-200 rounded-2xl shadow-sm p-5 overflow-hidden">
      <h2 className="text-lg font-semibold mb-5 text-neutral-black">
        {t("title")}
      </h2>

      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="min-w-full text-sm text-left border-collapse">
          <thead>
            <tr className="text-neutral-gray border-b border-neutral-200 uppercase text-xs">
              <th className="pb-3 font-medium">{t("doctors")}</th>
              <th className="pb-3 font-medium">{t("owner")}</th>
              <th className="pb-3 font-medium">{t("date")}</th>
              <th className="pb-3 font-medium">{t("status")}</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b) => (
              <tr
                key={b.id}
                className="border-t border-neutral-100 hover:bg-neutral-50 transition"
              >
                <td className="py-3 font-medium text-neutral-black">
                  {b.doctorName}
                </td>
                <td className="py-3">{b.ownerName}</td>
                <td className="py-3 text-neutral-gray">
                  {new Date(b.date).toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </td>
                <td className="py-3">
                  <span
                    className={`px-3 py-1 text-xs font-semibold rounded-full ${
                      b.status === "COMPLETED"
                        ? "bg-green-100 text-green-700"
                        : b.status === "PAYMENT_PENDING"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {t(b.status.toLowerCase())}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
      <div className="md:hidden space-y-4">
        {bookings.map((b) => (
          <div
            key={b.id}
            className="border border-neutral-200 rounded-xl p-4 shadow-sm bg-neutral-white hover:shadow-md transition"
          >
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-semibold text-neutral-black">
                {b.doctorName}
              </h3>
              <span
                className={`px-2.5 py-1 text-xs font-semibold rounded-full ${
                  b.status === "COMPLETED"
                    ? "bg-green-100 text-green-700"
                    : b.status === "PAYMENT_PENDING"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {t(b.status.toLowerCase())}
              </span>
            </div>
            <p className="text-sm text-neutral-gray">
              <span className="font-medium text-neutral-black">{t("owner")}:</span>{" "}
              {b.ownerName}
            </p>
            <p className="text-sm text-neutral-gray mt-1">
              <span className="font-medium text-neutral-black">{t("date")}:</span>{" "}
              {new Date(b.date).toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentBookings;
