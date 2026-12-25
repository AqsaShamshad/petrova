"use client";

import Tag from "./Tag";
import { useTranslation } from "react-i18next";
import { useRouter } from "next/navigation";
import Button from "./Button";

interface ReviewsSectionProps {
  doctorId: string|string[]; 
  totalReviews: number;
  ratings: {
    patientSatisfaction: number;
    diagnosis: number;
    staffBehavior: number;
    clinicEnvironment: number;
  };
  comments: {
    name: string;
    date: string;
    text: string;
    tags: string[];
  }[];
}

export default function ReviewsSection({
  doctorId,
  totalReviews,
  ratings,
  comments,
}: ReviewsSectionProps) {
  const { t } = useTranslation();
  const router = useRouter();

  // 👇 Navigate to review page
  const handlePostReview = () => {
    router.push(`/profile/${doctorId}/doctor-review`);
  };

  return (
    <section className="bg-neutral-white rounded-2xl shadow-md p-6 border border-neutral-light">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-neutral-black">
          {totalReviews.toLocaleString()} {t("reviews")}
        </h3>
        {/* Post Review Button */}
        <Button
          onClick={handlePostReview}
          className="bg-primary text-white px-4 py-2 rounded-xl hover:bg-primary/90"
        >
          {t("postReview")}
        </Button>
      </div>

      {/* Ratings Summary */}
      <div className="space-y-3 mb-6">
        <ProgressBar label={t("patientSatisfaction")} value={ratings.patientSatisfaction} />
        <ProgressBar label={t("diagnosis")} value={ratings.diagnosis} />
        <ProgressBar label={t("staffBehavior")} value={ratings.staffBehavior} />
        <ProgressBar label={t("clinicEnvironment")} value={ratings.clinicEnvironment} />
      </div>

      {/* Comments */}
      <div className="divide-y divide-neutral-light">
        {comments.map((c, i) => (
          <div key={i} className="py-4">
            <p className="text-sm text-neutral-charcoal">{c.text}</p>
            <div className="flex flex-wrap gap-2 mt-2">
              {c.tags.map((tText, idx) => (
                <Tag key={idx}>{tText}</Tag>
              ))}
            </div>
            <p className="mt-2 text-xs text-neutral-gray italic">
              — {c.name}, {c.date}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function ProgressBar({ label, value }: { label: string; value: number }) {
  const percentage = (value / 5) * 100;

  return (
    <div>
      <div className="flex justify-between text-xs text-neutral-charcoal mb-1">
        <span>{label}</span>
        <span className="font-medium text-neutral-black">{value}/5</span>
      </div>
      <div className="w-full h-2 bg-neutral-light rounded-full overflow-hidden">
        <div
          className="h-2 rounded-full bg-primary transition-all duration-300"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
