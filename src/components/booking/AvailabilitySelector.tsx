import React from "react";
import { Controller } from "react-hook-form";

interface Availability {
  id: string;
  startTime: string;
  endTime: string;
  fee: number;
  address?: string;
}

interface Doctor {
  availabilities: Availability[];
  onlineAvailabilities: Availability[];
}

interface Props {
  doctor: Doctor;
  control: any;
  setValue: any;
}

const AvailabilitySelector: React.FC<Props> = ({
  doctor,
  control,
  setValue,
}) => {
  const allOptions = [
    ...doctor.onlineAvailabilities.map((a) => ({ ...a, type: "ONLINE" })),
    ...doctor.availabilities.map((a) => ({ ...a, type: "CLINIC" })),
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Controller
        name="selectedAvailability"
        control={control}
        render={({ field }) => (
          <>
            {allOptions.map((opt) => (
              <div
                key={opt.id}
                onClick={() => setValue("selectedAvailability", opt.id)}
                className={`cursor-pointer border rounded-xl p-4 transition-all duration-150 ${
                  field.value === opt.id
                    ? "border-primary bg-primary/5"
                    : "border-neutral-200 hover:border-primary/40"
                }`}
              >
                <p className="font-semibold text-neutral-800">
                  {opt.type === "ONLINE"
                    ? "Video Consultation"
                    : opt.address || "Clinic"}
                </p>
                <p className="text-sm text-neutral-600">
                  {opt.startTime} - {opt.endTime}
                </p>
                <p className="text-sm font-medium text-primary mt-1">
                  Rs. {opt.fee}
                </p>
                {opt.type === "CLINIC" && opt.address && (
                  <p className="text-xs text-neutral-500 mt-1">
                    📍 {opt.address}
                  </p>
                )}
              </div>
            ))}
          </>
        )}
      />
    </div>
  );
};

export default AvailabilitySelector;
