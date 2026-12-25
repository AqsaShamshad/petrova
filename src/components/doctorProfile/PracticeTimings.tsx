"use client";

import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import Button from "./Button";

interface PracticeTimingsProps {
  id: string | string[];
  address: string;
  fee: number;
  clinicName:string;
  timings: { day: string; slot: string }[];
}

export default function PracticeTimings({
  id,
  address,
  fee,
  timings,
  clinicName
}: PracticeTimingsProps) {
  const router = useRouter();
  const { t } = useTranslation();

  const handleBookAppointment = () => {
    router.push(`/profile/${id}/book-appointment`);
  };

  return (
    <section className="bg-white rounded-2xl shadow-md p-5 sm:p-6 border border-neutral-200 hover:shadow-lg transition-all duration-200">
      {/* Header */}
      <div className="mb-3">
        <h3 className="text-lg font-bold text-primary">{clinicName}</h3>
        <h3 className="text-base font-semibold text-neutral-800">{address}</h3>
        <p className="text-sm text-primary-dark font-medium mt-1">
          {t("fee")}: Rs. {fee.toLocaleString()}
        </p>
      </div>

      {/* Timings Table */}
      <div className="mt-4 overflow-hidden rounded-lg border border-neutral-200">
        <table className="w-full text-sm">
          <thead className="bg-neutral-100">
            <tr>
              <th className="py-2 px-3 text-left font-semibold text-neutral-700">
                {t("dayLabel")}
              </th>
              <th className="py-2 px-3 text-left font-semibold text-neutral-700">
                {t("timeSlotLabel")}
              </th>
            </tr>
          </thead>
          <tbody>
            {timings.map((tData, i) => (
              <tr
                key={i}
                className={`${
                  i % 2 === 0 ? "bg-neutral-50" : "bg-white"
                } hover:bg-primary/5 transition-colors`}
              >
                <td className="py-2 px-3 font-medium text-neutral-700">
                  {tData.day}
                </td>
                <td className="py-2 px-3 text-neutral-600">{tData.slot}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Actions */}
      <div className="mt-6">
        <Button className="w-full sm:w-auto" onClick={handleBookAppointment}>
          {t("bookAppointment")}
        </Button>
      </div>
    </section>
  );
}
