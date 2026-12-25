"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "next/navigation";
import { useTranslation } from "react-i18next";

import AppointmentCard from "@/components/doctorProfile/AppointmentCard";
import PracticeTimings from "@/components/doctorProfile/PracticeTimings";
import ProfileCard from "@/components/doctorProfile/ProfileCard";
import Qualifications from "@/components/doctorProfile/Qualifications";
import ReviewsSection from "@/components/doctorProfile/ReviewsSection";
import OnlineAvailability from "@/components/doctorProfile/OnlineAvailability";

export default function DoctorProfilePage() {
  const { id } = useParams();
  const { t } = useTranslation();

  const [doctor, setDoctor] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    const fetchDoctor = async () => {
      try {
        const res = await axios.get(`/api/onboarding/doctor/${id}`);
        setDoctor(res.data.doctor);
      } catch (err) {
        console.error("❌ Error fetching doctor:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchDoctor();
  }, [id]);

  if (loading)
    return <p className="text-center py-10">{t("loadingProfile")}</p>;
  if (!doctor)
    return <p className="text-center py-10">{t("doctorNotFound")}</p>;

  const reviews = doctor.reviews || [];
  const totalReviews = reviews.length;

  const avg = (arr: boolean[]) =>
    arr.length ? arr.filter(Boolean).length / arr.length : 0;

  const ratings = {
    patientSatisfaction: Number(
      (avg(reviews.map((r: any) => r.satisfied)) * 5).toFixed(1)
    ),
    diagnosis: Number(
      (avg(reviews.map((r: any) => r.diagnosisSatisfied)) * 5).toFixed(1)
    ),
    staffBehavior: Number(
      (avg(reviews.map((r: any) => r.staffSatisfied)) * 5).toFixed(1)
    ),
    clinicEnvironment: Number(
      (avg(reviews.map((r: any) => r.environmentSatisfied)) * 5).toFixed(1)
    ),
  };

  const comments = reviews.map((r: any) => ({
    name: r.anonymous ? t("anonymous") : doctor.user?.name || t("patient"),
    date: new Date(r.submittedAt).toLocaleDateString(),
    text: r.story,
    tags: [
      `${t("waitTime")}: ${r.waitTime}`,
      `${t("consultTime")}: ${r.consultTime}`,
      r.processEasy ? t("easyProcess") : t("difficultProcess"),
    ],
  }));

  return (
    <main className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      {/* Profile Info */}
      <ProfileCard
        name={doctor.name}
        title={t("verifiedDoctor")}
        services={doctor.services?.join(", ")}
        category={doctor?.category}
        qualifications={doctor.qualifications
          ?.map((q: any) => q.degree)
          .join(", ")}
        reviews={doctor.reviews?.length || 0}
        experience={doctor.yearsExperience}
        imageUrl={doctor.user?.avatar || "/doctor.jpg"}
      />

      {/* Reviews + Appointment side by side */}
      <div className="grid gap-6 md:grid-cols-[2fr_1fr] grid-cols-1">
        <ReviewsSection
          totalReviews={totalReviews}
          ratings={ratings}
          comments={comments}
          doctorId={id}
        />

        <AppointmentCard
          clinics={
            doctor.availabilities?.map((a: any) => ({
              name: doctor.location,
              fee: a.fee,
              timings: `${a.days.join(", ")} - ${a.startTime} to ${a.endTime}`,
            })) || []
          }
          id={id}
        />
      </div>

      {/* Practice Timings */}
      <div className="space-y-6">
        {doctor.availabilities?.map((a: any, idx: number) => (
          <PracticeTimings
            key={idx}
            address={a.address}
            fee={a.fee}
            timings={a.days.map((day: string) => ({
              day,
              slot: `${a.startTime} - ${a.endTime}`,
            }))}
            clinicName={a.clinicName}
            id={id}
          />
        ))}
      </div>
      <OnlineAvailability
        id={id}
        onlineAvailabilities={doctor.onlineAvailabilities}
      />
      {/* Qualifications */}
      <Qualifications qualifications={doctor.qualifications || []} />
    </main>
  );
}
