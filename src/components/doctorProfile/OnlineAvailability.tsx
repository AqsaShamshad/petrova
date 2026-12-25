"use client";

import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import Button from "./Button";

interface OnlineAvailabilityProps {
  id: string | string[];
  onlineAvailabilities?: {
    id: string;
    days: string[];
    startTime: string;
    endTime: string;
    fee: number;
  }[];
}

export default function OnlineAvailability({
  id,
  onlineAvailabilities = [],
}: OnlineAvailabilityProps) {
  const router = useRouter();
  const { t } = useTranslation();

  if (!onlineAvailabilities.length) return null;

  const handleBookOnline = () => {
    router.push(`/profile/${id}/book-appointment`);
  };

  return (
    <section className="bg-white rounded-2xl shadow-md p-5 sm:p-6 border border-neutral-200 hover:shadow-lg transition-all duration-200">
      {/* Header */}
      <div className="mb-3">
        <h3 className="text-base font-bold text-neutral-800">
          {t("onlineConsultation")}
        </h3>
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
              <th className="py-2 px-3 text-left font-semibold text-neutral-700">
                {t("fee")}
              </th>
            </tr>
          </thead>
          <tbody>
            {onlineAvailabilities.map((a, i) =>
              a.days.map((day, j) => (
                <tr
                  key={`${i}-${j}`}
                  className={`${
                    (i + j) % 2 === 0 ? "bg-neutral-50" : "bg-white"
                  } hover:bg-primary/5 transition-colors`}
                >
                  <td className="py-2 px-3 font-medium text-neutral-700">
                    {day}
                  </td>
                  <td className="py-2 px-3 text-neutral-600">
                    {a.startTime} - {a.endTime}
                  </td>
                  <td className="py-2 px-3 text-neutral-600">
                    Rs. {a.fee.toLocaleString()}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Actions */}
      <div className="mt-6">
        <Button className="w-full sm:w-auto" onClick={handleBookOnline}>
          {t("bookAppointment")}
        </Button>
      </div>
    </section>
  );
}
