"use client";
import React from "react";
import InputField from "../InputField";
import { useTranslation } from "react-i18next";

interface Experience {
  designation: string;
  workplace: string;
}

interface ExperienceSectionProps {
  experiences: Experience[];
  addExperience: () => void;
  removeExperience: (index: number) => void;
  updateExperience: (
    index: number,
    field: keyof Experience,
    value: string
  ) => void;
}

const ExperienceSection: React.FC<ExperienceSectionProps> = ({
  experiences,
  addExperience,
  removeExperience,
  updateExperience,
}) => {
  const { t } = useTranslation();

  return (
    <div className="md:space-y-4 space-y-2">
      <div className="flex justify-between items-center">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          {t("professionalExperience")}<span className="text-red-600">*</span>
        </label>
        <button
          type="button"
          onClick={addExperience}
          className="text-sm text-primary hover:text-emerald-700 font-medium flex items-center space-x-1"
        >
          <span>{t("addAnother")}</span>
        </button>
      </div>

      {experiences.map((exp, index) => (
        <div
          key={index}
          className="border border-gray-200 dark:border-gray-600 rounded-lg md:p-4 p-2 space-y-3"
        >
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
              {t("experience")} #{index + 1}
            </span>
            {experiences.length > 1 && (
              <button
                type="button"
                onClick={() => removeExperience(index)}
                className="text-red-500 hover:text-red-700 text-sm"
              >
                {t("remove")}
              </button>
            )}
          </div>

          {/* Two Inputs in a Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField
              label={t("designation")}
              value={exp.designation}
              onChange={(value) => updateExperience(index, "designation", value)}
              placeholder={t("designationPlaceholder")}
            />
            <InputField
              label={t("hospitalClinic")}
              value={exp.workplace}
              onChange={(value) => updateExperience(index, "workplace", value)}
              placeholder={t("hospitalPlaceholder")}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default ExperienceSection;
