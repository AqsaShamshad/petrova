"use client";

import React from "react";
import { useFormContext, useFieldArray, Controller } from "react-hook-form";
import { useTranslation } from "react-i18next";
import InputField from "../InputField";

interface StepThreeProps {
  onNext: () => void;
  onBack: () => void;
}

const StepThree: React.FC<StepThreeProps> = ({ onNext, onBack }) => {
  const { t } = useTranslation();

  const {
    control,
    watch,
    setValue,
    trigger,
    formState: { errors },
  } = useFormContext();

  const { fields, append, remove } = useFieldArray({
    control,
    name: "availabilities",
  });

  const availabilities = watch("availabilities") || [];
  const daysOfWeek = [
    t("monday"),
    t("tuesday"),
    t("wednesday"),
    t("thursday"),
    t("friday"),
    t("saturday"),
    t("sunday"),
  ];

  const toggleDay = (index: number, day: string) => {
    const slot = availabilities[index];
    const newDays = slot.days?.includes(day)
      ? slot.days.filter((d: string) => d !== day)
      : [...(slot.days || []), day];

    setValue(`availabilities.${index}.days`, newDays, { shouldValidate: true });
  };

  const handleContinue = async () => {
    const valid = await trigger("availabilities");
    if (valid) onNext();
  };

  return (
    <div className="md:space-y-8 space-y-3">
      {/* Header */}
      <div className="text-center">
        <h2 className="md:text-2xl text-lg  font-bold text-gray-800 dark:text-gray-100">
          {t("clinicAvailabilityTitle")}
        </h2>
        <p className="text-gray-600 md;text-lg leading-4 text-sm dark:text-gray-400 md:mt-2 mt-0 ">
          {t("clinicAvailabilitySubtitle")}
        </p>
      </div>

      {/* Availability Slots */}
      {fields.map((field, index) => {
        const slot = availabilities[index] || { days: [] };

        return (
          <div
            key={field.id}
            className="border border-gray-200 dark:border-gray-700 rounded-2xl md:p-6 p-3 shadow-sm hover:shadow-md transition-all duration-300 bg-white dark:bg-gray-800"
          >
            <div className="flex flex-row justify-between items-start md:mb-4 mb-2">
              <h3 className="font-semibold text-lg text-gray-800 dark:text-gray-200">
                {t("availabilitySlot")} #{index + 1}
              </h3>

              {fields.length > 1 && (
                <button
                  type="button"
                  className="text-red-500 text-sm font-medium hover:text-red-600 mt-0 flex items-center gap-1"
                  onClick={() => remove(index)}
                >
                  {/* Mobile: only show X */}
                  <span className="sm:hidden text-lg font-bold">×</span>

                  {/* Desktop: show X Remove Slot */}
                  <span className="hidden sm:inline">
                    × {t("removeSlot")}
                  </span>
                </button>
              )}
            </div>


            {/* Days Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 md:mb-2 mb-0">
                {t("selectDays")} <span className="text-red-500">*</span>
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                {daysOfWeek.map((day) => (
                  <button
                    key={day}
                    type="button"
                    onClick={() => toggleDay(index, day)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium border transition-all duration-200 ${slot.days?.includes(day)
                        ? "bg-primary text-white border-primary shadow-sm"
                        : "bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-600"
                      }`}
                  >
                    {day}
                  </button>
                ))}
              </div>
            </div>

            {/* Time + Fee */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:mt-5 mt-3">
              <Controller
                name={`availabilities.${index}.startTime`}
                control={control}
                rules={{ required: t("startTimeRequired") as string }}
                render={({ field, fieldState }) => (
                  <div>
                    <InputField
                      label={`${t("startTime")} *`}
                      type="time"
                      value={field.value || ""}
                      onChange={field.onChange}
                    />
                    {fieldState.error && (
                      <p className="text-red-500 text-sm mt-1">{fieldState.error.message}</p>
                    )}
                  </div>
                )}
              />

              <Controller
                name={`availabilities.${index}.endTime`}
                control={control}
                rules={{ required: t("endTimeRequired") as string }}
                render={({ field, fieldState }) => (
                  <div>
                    <InputField
                      label={`${t("endTime")} *`}
                      type="time"
                      value={field.value || ""}
                      onChange={field.onChange}
                    />
                    {fieldState.error && (
                      <p className="text-red-500 text-sm mt-1">{fieldState.error.message}</p>
                    )}
                  </div>
                )}
              />

              <Controller
                name={`availabilities.${index}.fee`}
                control={control}
                rules={{
                  required: t("feeRequired") as string,
                  min: { value: 1, message: t("feeMin") as string },
                }}
                render={({ field, fieldState }) => (
                  <div>
                    <InputField
                      label={`${t("consultationFee")} *`}
                      type="number"
                      placeholder="2000"
                      value={field.value ?? ""}
                      onChange={(val) => field.onChange(Number(val))}
                    />
                    {fieldState.error && (
                      <p className="text-red-500 text-sm mt-1">{fieldState.error.message}</p>
                    )}
                  </div>
                )}
              />
            </div>

            {/* Clinic Name + Address */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
              <Controller
                name={`availabilities.${index}.clinicName`}
                control={control}
                rules={{ required: t("clinicNameRequired") as string }}
                render={({ field, fieldState }) => (
                  <div>
                    <InputField
                      label={`${t("clinicName")} *`}
                      type="text"
                      placeholder={t("clinicNamePlaceholder")}
                      value={field.value ?? ""}
                      onChange={field.onChange}
                    />
                    {fieldState.error && (
                      <p className="text-red-500 text-sm mt-1">{fieldState.error.message}</p>
                    )}
                  </div>
                )}
              />

              <Controller
                name={`availabilities.${index}.address`}
                control={control}
                rules={{ required: t("addressRequired") as string }}
                render={({ field, fieldState }) => (
                  <div>
                    <InputField
                      label={`${t("clinicAddress")} *`}
                      type="text"
                      placeholder={t("clinicAddressPlaceholder")}
                      value={field.value ?? ""}
                      onChange={field.onChange}
                    />
                    {fieldState.error && (
                      <p className="text-red-500 text-sm mt-1">{fieldState.error.message}</p>
                    )}
                  </div>
                )}
              />
            </div>
          </div>
        );
      })}

      <div className="flex justify-center">
        <button
          type="button"
          onClick={() =>
            append({
              days: [],
              startTime: "",
              endTime: "",
              fee: "",
              clinicName: "",
              address: "",
            })
          }
          className="px-5 py-2 border border-primary text-primary rounded-lg font-medium hover:bg-primary hover:text-white transition-all duration-300"
        >
          {t("addAnotherSlot")}
        </button>
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 pt-6 border-t border-gray-200 dark:border-gray-700">
        <button
          type="button"
          onClick={onBack}
          className="w-full sm:w-auto px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
        >
           {t("back")}
        </button>

        <button
          type="button"
          onClick={handleContinue}
          className="w-full sm:w-auto px-8 py-3 bg-primary text-white rounded-lg font-semibold shadow-md hover:bg-emerald-700 hover:shadow-lg transition-all duration-300"
        >
          {t("continue")} 
        </button>
      </div>
    </div>
  );
};

export default StepThree;
