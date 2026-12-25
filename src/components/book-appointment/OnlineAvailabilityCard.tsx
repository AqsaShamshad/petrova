"use client";

import { useTranslation } from "react-i18next";

interface OnlineAvailability {
  days: string[];
  startTime: string;
  endTime: string;
  fee: number;
}

interface Props {
  availability: OnlineAvailability;
  isSelected: boolean;
  onSelect: () => void;
}

export default function OnlineAvailabilityCard({
  availability,
  isSelected,
  onSelect,
}: Props) {
  const { t } = useTranslation();

  return (
    <div
      className={`p-4 border-2 rounded-xl transition-all ${isSelected
        ? "border-primary bg-primary/5 ring-2 ring-primary/20"
        : "border-neutral-gray/30 hover:border-primary/50 hover:bg-neutral-light"
        }`}
         onClick={onSelect}
    >
      <div className="flex flex-col sm:flex-row justify-between gap-3">
        <div className="flex-1">
          <h4 className="font-semibold text-lg">{t("onlineConsultation")}</h4>

          <p className="text-neutral-gray text-sm mt-1">💻 {t("online")}</p>

          <p className="text-neutral-gray text-sm mt-2">
            🕒 {availability.startTime} – {availability.endTime}
          </p>

          {/* DAYS */}
          <div className="mt-2">
            <p className="text-neutral-gray text-sm">
              📅 {availability.days.join(", ")}
            </p>
          </div>

        </div>

        <div className="text-right">
          <p className="text-2xl font-bold text-primary">{availability.fee}</p>
          <p className="text-neutral-gray text-sm">{t("consultation")}</p>
        </div>
      </div>
    </div>
  );
}
