"use client";

import React, { useState } from "react";
import InputField from "../InputField";
import { useFormContext, Controller } from "react-hook-form";
import Select from "react-select";
import { categoryOption } from "@/utils/doctorSpecialization";
import ExperienceSection from "./ExperienceSection";
import QualificationSection from "./QualificationSection";
import { useTranslation } from "react-i18next";

interface QualificationType {
  degree: string;
  institution: string;
}

interface ExperienceType {
  designation: string;
  workplace: string;
}

interface StepTwoProps {
  onNext: () => void;
  onBack: () => void;
  qualifications: QualificationType[];
  setQualifications: React.Dispatch<React.SetStateAction<QualificationType[]>>
    experiences: ExperienceType[];
    setUploadedFiles: React.Dispatch<React.SetStateAction<File[]>>
  setExperiences: React.Dispatch<React.SetStateAction<ExperienceType[]>>
  uploadedFiles : File[]
}





const StepTwo: React.FC<StepTwoProps> = ({ onNext, onBack , qualifications , setQualifications ,experiences , setExperiences,setUploadedFiles , uploadedFiles }) => {
  const { t } = useTranslation();
  const { control, setValue } = useFormContext();

  // const [qualifications, setQualifications] = useState<QualificationType[]>([
  //   { degree: "", institution: "" },
  // ]);
  // const [experiences, setExperiences] = useState<ExperienceType[]>([
  //   { designation: "", workplace: "" },
  // ]);
  // const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);

  const serviceOptions = [
    { value: "vet-doctor", label: t("vetDoctor") },
    { value: "x-rays", label: t("xRays") },
    { value: "surgery", label: t("surgery") },
    { value: "vaccination", label: t("vaccination") },
    { value: "dental-care", label: t("dentalCare") },
    { value: "grooming", label: t("grooming") },
    { value: "lab-tests", label: t("labTests") },
    { value: "nutrition", label: t("nutrition") },
  ];

  // Qualification handlers
  const addQualification = () => {
    const updated = [...qualifications, { degree: "", institution: "" }];
    setQualifications(updated);
    setValue("qualifications", updated);
  };

  const removeQualification = (index: number) => {
    if (qualifications.length > 1) {
      const updated = qualifications.filter((_, i) => i !== index);
      setQualifications(updated);
      setValue("qualifications", updated);
    }
  };

  const updateQualification = (
    index: number,
    field: keyof QualificationType,
    value: string
  ) => {
    const updated = qualifications.map((qual, i) =>
      i === index ? { ...qual, [field]: value } : qual
    );
    setQualifications(updated);
    setValue("qualifications", updated);
  };

  // Experience handlers
  const addExperience = () => {
    const updated = [...experiences, { designation: "", workplace: "" }];
    setExperiences(updated);
    setValue("experiences", updated);
  };

  const removeExperience = (index: number) => {
    if (experiences.length > 1) {
      const updated = experiences.filter((_, i) => i !== index);
      setExperiences(updated);
      setValue("experiences", updated);
    }
  };

  const updateExperience = (
    index: number,
    field: keyof ExperienceType,
    value: string
  ) => {
    const updated = experiences.map((exp, i) =>
      i === index ? { ...exp, [field]: value } : exp
    );
    setExperiences(updated);
    setValue("experiences", updated);
  };

  // File upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newFiles = Array.from(files);
      const updated = [...uploadedFiles, ...newFiles];
      setUploadedFiles(updated);
      setValue("documents", updated);
    }
  };

  const removeFile = (index: number) => {
    const updated = uploadedFiles.filter((_, i) => i !== index);
    setUploadedFiles(updated);
    setValue("documents", updated);
  };

  const isFormValid =
    qualifications.every((q) => q.degree && q.institution) &&
    experiences.every((exp) => exp.designation && exp.workplace);

  return (
    <div className="md:space-y-6 space-y-3">
      <div className="text-center">
        <h2 className="md:text-2xl text-lg font-bold text-gray-800 dark:text-white">
          {t("professionalDetails")}
        </h2>
        <p className="text-gray-600 dark:text-gray-300 md:text-lg text-sm leading-6 md:mt-2">
          {t("professionalSubtitle")}
        </p>
      </div>

      {/* Experience & Specialization */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:gap-6 gap-3">
        <Controller
          name="experience"
          control={control}
          rules={{
            required: t("experienceRequired"),
            min: { value: 0, message: t("experienceMin") },
            max: { value: 50, message: t("experienceMax") },
          }}
          render={({ field }) => (
            <InputField
              label={t("yearsOfExperience")}
              type="number"
              placeholder="5"
              min="0"
              max="50"
              value={field.value ?? ""}
              onChange={field.onChange}
            />
          )}
        />

        <Controller
          name="category"
          control={control}
          render={({ field }) => (
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 md:mb-2 mb-0">
                {t("specialization")}
                <span className="text-red-600">*</span>
              </label>
              <Select
                {...field}
                options={categoryOption}
                className="react-select-container"
                classNamePrefix="react-select"
                value={
                  categoryOption.find((opt) => opt.value === field.value) || null
                }
                onChange={(selected) =>
                  field.onChange(selected ? selected.value : null)
                }
              />
            </div>
          )}
        />
      </div>

      {/* Services Offered */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 md:mb-2 mb-0">
          {t("servicesOffered")}
          <span className="text-red-600">*</span>
        </label>
        <Controller
          name="services"
          control={control}
          render={({ field }) => (
            <Select
              {...field}
              isMulti
              options={serviceOptions}
              className="react-select-container"
              classNamePrefix="react-select"
              value={serviceOptions.filter((opt) =>
                (field.value || []).includes(opt.value)
              )}
              onChange={(selected) =>
                field.onChange(selected ? selected.map((s) => s.value) : [])
              }
            />
          )}
        />
      </div>

      {/* Qualifications */}
      <QualificationSection
        qualifications={qualifications}
        addQualification={addQualification}
        removeQualification={removeQualification}
        updateQualification={updateQualification}
      />

      {/* Experience */}
      <ExperienceSection
        experiences={experiences}
        addExperience={addExperience}
        removeExperience={removeExperience}
        updateExperience={updateExperience}
      />

      {/* File Upload */}
      <div className="md:space-y-4 space-y-2">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          {t("uploadDocuments")} <span className="text-red-600">*</span>
        </label>
        <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 text-center hover:border-primary transition-colors duration-200">
          <input
            type="file"
            multiple
            accept=".jpg,.jpeg,.png,.pdf"
            onChange={handleFileUpload}
            className="hidden"
            id="file-upload"
          />
          <label htmlFor="file-upload" className="cursor-pointer block">
            <div className="text-gray-600 dark:text-gray-400 md:mb-2 mb-0">
              <svg
                className="w-8 h-8 mx-auto mb-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                />
              </svg>
              {t("clickToUpload")}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              {t("supportedFormats")}
            </div>
          </label>
        </div>

        {uploadedFiles.length > 0 && (
          <div className="space-y-2">
            <span className="text-sm text-gray-600 dark:text-gray-400">
              {t("uploadedFiles")}
            </span>
            {uploadedFiles.map((file, i) => (
              <div
                key={i}
                className="flex justify-between items-center bg-gray-50 dark:bg-gray-700 rounded-lg px-3 py-2"
              >
                <span className="text-sm truncate">{file.name}</span>
                <button
                  type="button"
                  onClick={() => removeFile(i)}
                  className="text-red-500 hover:text-red-700 text-sm"
                >
                  {t("remove")}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex flex-col justify-end items-end gap-3 sm:gap-0 pt-6 border-t border-gray-200 dark:border-gray-700">
        {/* <button
          onClick={onBack}
          type="button"
          className="w-full sm:w-auto px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
        >
           {t("back")}
        </button> */}

        <button
          onClick={onNext}
          type="button"
          className="w-full sm:w-auto px-8 py-3 bg-primary text-white rounded-lg font-semibold shadow-md hover:shadow-lg transition-all duration-300"

        >
          {t("continue")}
        </button>
      </div>
    </div>
  );
};

export default StepTwo;
