"use client";

import React from "react";
import { useFormContext, useFieldArray, Controller } from "react-hook-form";
import InputField from "../InputField";
import { useTranslation } from "react-i18next";

interface StepFourProps {
  onNext: () => void;
  onBack: () => void;
  onSubmit: (data: any) => void;
  loading?: boolean
}

const StepFour: React.FC<StepFourProps> = ({ onNext, onBack, onSubmit, loading }) => {
  const { t } = useTranslation();

  const { control, watch, setValue, trigger, getValues } = useFormContext();
  const { fields, append, remove } = useFieldArray({
    control,
    name: "onlineAvailabilities",
  });

  const wantsOnline = watch("wantsOnline") as "yes" | "no" | "";
  const onlineAvailabilities = watch("onlineAvailabilities") || [];
  const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

  const toggleDay = (index: number, day: string) => {
    const slot = onlineAvailabilities[index];
    const newDays = slot.days?.includes(day)
      ? slot.days.filter((d: string) => d !== day)
      : [...(slot.days || []), day];
    setValue(`onlineAvailabilities.${index}.days`, newDays, { shouldValidate: true });
  };

  const handleContinue = async () => {
    const valid = await trigger(["wantsOnline", "onlineAvailabilities"]);
    if (valid) {
      const finalData = getValues();
      onSubmit(finalData);
      onNext();
    }
  };

  return (
    <div className="md:space-y-8 space-y-3">
      {/* Heading */}
      <div className="text-center space-y-2">
        <h2 className="md:text-2xl text-lg font-bold text-gray-900 dark:text-white">
          {t("onlineConsultation")}
        </h2>
        <p className="text-gray-600 text-sm md:text-lg leading-5 dark:text-gray-400">
          {t("onlineConsultationDesc")}
        </p>
      </div>

      {/* wantsOnline Radio Group */}
      <Controller
        name="wantsOnline"
        control={control}
        rules={{ required: t("pickAtLeastOneDay") as string }}
        render={({ field, fieldState }) => (
          <div className="bg-gray-50 dark:bg-gray-800 rounded-xl md:p-6 p-3 shadow-sm border border-gray-200 dark:border-gray-700">
            <label className="block font-medium text-gray-800 dark:text-gray-200 mb-4">
              {t("wantToProvideOnline")} <span className="text-red-500">*</span>
            </label>
            <div className="flex flex-col sm:flex-row gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  value="yes"
                  checked={field.value === "yes"}
                  onChange={() => field.onChange("yes")}
                  className="accent-primary"
                />
                <span>{t("yes")}</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  value="no"
                  checked={field.value === "no"}
                  onChange={() => field.onChange("no")}
                  className="accent-primary"
                />
                <span>{t("no")}</span>
              </label>
            </div>
            {fieldState.error && (
              <p className="text-red-500 text-sm md:mt-2 mt-0">{fieldState.error.message}</p>
            )}
          </div>
        )}
      />

      {/* Conditional availability slots */}
      {wantsOnline === "yes" && (
        <div className="md:space-y-6 space-y-3">
          <div className="flex justify-between items-center">
            <h3 className="md:text-lg text-base font-semibold text-gray-800 dark:text-gray-200">
              {t("onlineConsultationSchedule")}
            </h3>
            <button
              type="button"
              onClick={() => append({ days: [], startTime: "", endTime: "", fee: "" })}
              className="text-sm text-primary font-medium hover:text-emerald-700"
            >
              {t("addAnotherSlot")}
            </button>
          </div>

          {fields.map((field, index) => {
            const slot = onlineAvailabilities[index] || { days: [] };

            return (
              <div
                key={field.id}
                className="border border-gray-200 dark:border-gray-700 rounded-xl p-5 space-y-5 shadow-sm bg-white dark:bg-gray-900"
              >
                {/* Header */}
                <div className="flex justify-between items-start sm:items-center mb-3">
                  <h4 className="font-semibold text-gray-900 dark:text-white">
                    {t("slot")} {index + 1}
                  </h4>
                  {fields.length > 1 && (
                    <button
                      type="button"
                      onClick={() => remove(index)}
                      className="text-red-500 text-sm font-medium hover:text-red-600 mt-1 sm:mt-0"
                    >
                      {t("remove")}
                    </button>
                  )}
                </div>

                {/* Days Selection */}
                <Controller
                  name={`onlineAvailabilities.${index}.days`}
                  control={control}
                  rules={{
                    validate: (days) =>
                      days && days.length > 0 ? true : t("pickAtLeastOneDay"),
                  }}
                  render={({ field, fieldState }) => (
                    <>
                      <label className="block font-medium text-gray-700 dark:text-gray-300 mb-2">
                        {t("availableDays")} <span className="text-red-500">*</span>
                      </label>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                        {daysOfWeek.map((day) => (
                          <button
                            key={day}
                            type="button"
                            onClick={() => toggleDay(index, day)}
                            className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${field.value?.includes(day)
                                ? "bg-primary text-white shadow"
                                : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                              }`}
                          >
                            {day}
                          </button>
                        ))}
                      </div>
                      {fieldState.error && (
                        <p className="text-red-500 text-sm mt-1">{fieldState.error.message}</p>
                      )}
                    </>
                  )}
                />

                {/* Time and Fee Inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  <Controller
                    name={`onlineAvailabilities.${index}.startTime`}
                    control={control}
                    rules={{ required: t("startTimeRequired") as string }}
                    render={({ field, fieldState }) => (
                      <div>
                        <InputField
                          label={t("startTime")}
                          type="time"
                          value={field.value || ""}
                          onChange={(val) => field.onChange(val)}
                        />
                        {fieldState.error && (
                          <p className="text-red-500 text-sm mt-1">{fieldState.error.message}</p>
                        )}
                      </div>
                    )}
                  />

                  <Controller
                    name={`onlineAvailabilities.${index}.endTime`}
                    control={control}
                    rules={{ required: t("endTimeRequired") as string }}
                    render={({ field, fieldState }) => (
                      <div>
                        <InputField
                          label={t("endTime")}
                          type="time"
                          value={field.value || ""}
                          onChange={(val) => field.onChange(val)}
                        />
                        {fieldState.error && (
                          <p className="text-red-500 text-sm mt-1">{fieldState.error.message}</p>
                        )}
                      </div>
                    )}
                  />

                  <Controller
                    name={`onlineAvailabilities.${index}.fee`}
                    control={control}
                    rules={{
                      required: t("feeRequired") as string,
                      min: { value: 1, message: t("feeMustBeAtLeast1") as string },
                    }}
                    render={({ field, fieldState }) => (
                      <div>
                        <InputField
                          label={t("fee")}
                          type="number"
                          placeholder="1500"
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

                {slot.startTime && slot.endTime && slot.startTime >= slot.endTime && (
                  <p className="text-red-500 text-sm">{t("endTimeMustBeAfterStart")}</p>
                )}
              </div>
            );
          })}
        </div>
      )}

      {wantsOnline === "no" && (
        <div className="bg-blue-50 dark:bg-blue-900 border border-blue-200 dark:border-blue-800 rounded-lg p-4 text-center text-blue-700 dark:text-blue-300">
          {t("inPersonOnly")}
        </div>
      )}

      {/* Navigation */}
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
          disabled={loading}
          onClick={handleContinue}
          className={`px-8 py-3 rounded-lg font-semibold text-white shadow-lg transition-all duration-300 ${loading
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-primary hover:shadow-xl"
            }`}        >
          {t("submit")}
        </button>
      </div>
    </div>
  );
};

export default StepFour;
