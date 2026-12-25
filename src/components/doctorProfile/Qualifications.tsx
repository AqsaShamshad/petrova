"use client";

import { useTranslation } from "react-i18next";

interface QualificationsProps {
  qualifications: {
    institution: string;
    degree: string;
  }[];
}

export default function Qualifications({ qualifications }: QualificationsProps) {
  const { t } = useTranslation();

  return (
    <section className="bg-neutral-white rounded-xl shadow-sm p-6 border border-neutral-light transition-all duration-300 hover:shadow-md">
      {/* Header */}
      <div className="flex items-center gap-2 mb-5">
        <span className="w-2 h-6 bg-accent-teal rounded"></span>
        <h3 className="text-lg font-bold text-neutral-black">
          {t("qualificationsTitle")}
        </h3>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b-2 border-primary-light">
              <th className="text-left pb-3 px-1 font-medium text-secondary-dark uppercase tracking-wide text-xs">
                {t("instituteLabel")}
              </th>
              <th className="text-left pb-3 px-1 font-medium text-secondary-dark uppercase tracking-wide text-xs">
                {t("degreeLabel")}
              </th>
            </tr>
          </thead>
          <tbody>
            {qualifications.map((q, i) => (
              <tr
                key={i}
                className="border-b border-neutral-light last:border-0 transition-colors duration-200 hover:bg-primary-light/10"
              >
                <td className="py-4 px-1 font-medium text-neutral-charcoal">
                  {q.institution}
                </td>
                <td className="py-4 px-1 text-neutral-gray">{q.degree}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Empty State */}
      {qualifications.length === 0 && (
        <div className="text-center py-8 text-neutral-gray italic">
          {t("noQualifications")}
        </div>
      )}
    </section>
  );
}
