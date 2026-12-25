"use client";
import React from "react";
import InputField from "../InputField";
import { useTranslation } from "react-i18next";

interface Qualification {
  degree: string;
  institution: string;
}

interface QualificationSectionProps {
  qualifications: Qualification[];
  addQualification: () => void;
  removeQualification: (index: number) => void;
  updateQualification: (
    index: number,
    field: keyof Qualification,
    value: string
  ) => void;
}

const QualificationSection: React.FC<QualificationSectionProps> = ({
  qualifications,
  addQualification,
  removeQualification,
  updateQualification,
}) => {
  const { t } = useTranslation();

  return (
    <div className="md:space-y-4 space-y-2">
      <div className="flex justify-between items-center">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          {t("educationalQualifications")}
          <span className="text-red-600">*</span>
        </label>
        <button
          type="button"
          onClick={addQualification}
          className="text-sm text-primary hover:text-emerald-700 font-medium flex items-center space-x-1"
        >
          <span>{t("addAnother")}</span>
        </button>
      </div>

      {qualifications.map((qual, index) => (
        <div
          key={index}
          className="border border-gray-200 dark:border-gray-600 rounded-lg p-4 space-y-3"
        >
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
              {t("qualification")} #{index + 1}
            </span>
            {qualifications.length > 1 && (
              <button
                type="button"
                onClick={() => removeQualification(index)}
                className="text-red-500 hover:text-red-700 text-sm"
              >
                {t("remove")}
              </button>
            )}
          </div>

          {/* Inputs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField
              label={t("degree")}
              value={qual.degree}
              onChange={(value) => updateQualification(index, "degree", value)}
              placeholder={t("degreePlaceholder")}
            />
            <InputField
              label={t("instituteUniversity")}
              value={qual.institution}
              onChange={(value) => updateQualification(index, "institution", value)}
              placeholder={t("institutePlaceholder")}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default QualificationSection;
