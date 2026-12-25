"use client";

import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import Button from "./Button";

interface Clinic {
  address: string;
  fee: number;
  timings: string;
}

interface AppointmentCardProps {
  id: string | string[];
  clinics: Clinic[];
}

export default function AppointmentCard({ id, clinics }: AppointmentCardProps) {
  const router = useRouter();
  const { t } = useTranslation();

  const handleBookAppointment = () => {
    router.push(`/profile/${id}/book-appointment`);
  };

  return (
    <aside className="bg-neutral-white rounded-2xl shadow-md p-6 w-full md:w-80 border border-neutral-light hover:shadow-lg transition-shadow duration-200">
      {/* Title */}
      <h3 className="text-lg font-semibold text-neutral-black mb-4">
        {t("getConfirmedAppointment")}
      </h3>

      {/* Clinics List */}
      <div className="space-y-3">
        {clinics.map((c, i) => (
          <div
            key={i}
            className="p-4 border border-neutral-light rounded-xl hover:border-primary hover:bg-primary-light/10 cursor-pointer transition-colors"
          >
            <p className="font-semibold text-neutral-black">{c.address}</p>
            <p className="text-sm text-primary-dark font-medium mt-1">
              {t("fee")}: Rs. {c.fee}
            </p>
            <p className="text-xs text-neutral-charcoal mt-1">{c.timings}</p>
          </div>
        ))}
      </div>

      {/* CTA Button */}
      <div className="mt-6">
        <Button className="w-full" onClick={handleBookAppointment}>
          {t("bookAppointment")}
        </Button>
      </div>
    </aside>
  );
}
