"use client";

import React from "react";
import { useTranslation } from "react-i18next";

interface Appointment {
  id: string;
  pet: string;
  owner: string;
  date: string;
  time: string;
  status: string;
}

export default function UpcomingAppointments({
  appointments,
}: {
  appointments: Appointment[];
}) {
  const { t } = useTranslation();

  const upcoming = appointments.filter((a) => a.status === "APPROVED");

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-neutral-200 p-6 transition-all hover:shadow-md">
      {/* 🏷️ Header */}
      <div className="flex items-center justify-between mb-5 flex-wrap gap-2">
        <h2 className="text-lg md:text-xl font-semibold text-neutral-black flex items-center gap-2">
          {t("upcomingAppointments")}
        </h2>

        {upcoming.length > 0 && (
          <button className="text-sm text-primary font-medium hover:underline">
            {t("viewAll")}
          </button>
        )}
      </div>

      {/* 📅 Appointment List */}
      {upcoming.length > 0 ? (
        <ul className="space-y-4">
          {upcoming.map((a) => (
            <li
              key={a.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-neutral-50 hover:bg-neutral-100 transition-all rounded-xl p-4 border border-neutral-100"
            >
              <div className="space-y-0.5">
                <p className="font-semibold text-neutral-black text-base">
                  {a.pet || t("unknownPet")}
                </p>
                <p className="text-sm text-neutral-gray">
                  {t("owner")}:{" "}
                  <span className="font-medium text-neutral-700">
                    {a.owner || t("notAvailable")}
                  </span>
                </p>
              </div>

              <div className="text-right sm:text-right">
                <p className="text-sm font-medium text-neutral-black">
                  {a.date} • {a.time}
                </p>
                <span
                  className={`inline-block mt-1 px-3 py-1 rounded-full text-xs font-semibold ${
                    a.status === "APPROVED"
                      ? "bg-green-100 text-green-700"
                      : a.status === "PENDING"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {t(a.status.toLowerCase())}
                </span>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex flex-col items-center justify-center py-10 text-center">
          <p className="text-gray-500 text-sm">{t("noUpcomingAppointments")}</p>
        </div>
      )}
    </div>
  );
}
