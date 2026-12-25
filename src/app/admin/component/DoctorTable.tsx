"use client";

import React from "react";
import { useTranslation } from "react-i18next";
import DoctorRow from "./DoctorRow";
import DoctorCard from "./DoctorCard";

interface DoctorTableProps {
  loading: boolean;
  doctors: any[];
  onRefresh: () => Promise<void>;
}

export default function DoctorTable({ doctors ,onRefresh}: DoctorTableProps  ) {
  const { t } = useTranslation();

  if (!doctors.length) {
    return (
      <div className="text-center py-10 text-neutral-gray bg-neutral-white border border-neutral-light rounded-2xl shadow-sm">
        {t("noDoctors")}
      </div>
    );
  }

  return (
    <div className="bg-neutral-white border border-neutral-light xl:w-[990px] lg:w-[715px] rounded-2xl shadow-sm p-4 md:p-6">
      <h2 className="text-lg font-semibold text-neutral-black mb-4">
        {t("doctorList")}
      </h2>

      {/* 🖥️ Desktop Table */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="min-w-[1100px] w-full text-sm border-collapse">
          <thead className="bg-neutral-light text-neutral-charcoal uppercase text-xs border-b border-neutral-light">
            <tr>
              <th className="py-3 px-4 text-left font-medium">{t("name")}</th>
              <th className="py-3 px-4 text-left font-medium">{t("email")}</th>
              <th className="py-3 px-4 text-left font-medium">{t("mobile")}</th>
              <th className="py-3 px-4 text-left font-medium">{t("location")}</th>
              <th className="py-3 px-4 text-left font-medium">{t("verificationStatus")}</th>
              <th className="py-3 px-4 text-left font-medium">{t("profileStatus")}</th>
              <th className="py-3 px-4 text-left font-medium">{t("paymentStatus")}</th>
              <th className="py-3 px-4 text-left font-medium">{t("registrationFee")}</th>
              <th className="py-3 px-4 text-left font-medium">{t("details")}</th>
              <th className="py-3 px-4 text-center font-medium">{t("actions")}</th>
            </tr>
          </thead>
          <tbody>
            {doctors.map((doctor) => (
              <DoctorRow key={doctor.id} doctor={doctor} onRefresh={onRefresh} />
            ))}
          </tbody>
        </table>
      </div>


      {/* 📱 Mobile Cards */}
      <div className="lg:hidden space-y-4">
        {doctors.map((doctor) => (
          <DoctorCard key={doctor.id} doctor={doctor} />
        ))}
      </div>
    </div>
  );
}
