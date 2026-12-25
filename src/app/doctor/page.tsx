"use client";
import React, { useEffect, useState } from "react";
import DoctorStats from "./component/DoctorStats";
import UpcomingAppointments from "./component/UpcomingAppointments";
import {
  fetchDoctorProfile,
  fetchDoctorAppointments,
  fetchDoctorReviews,
} from "./lib/api";
import VerificationCard from "./component/VerificationCard";
import ReviewsSection from "./component/ReviewsSection";
import { useTranslation } from "react-i18next";
import { getFcmToken, initFirebase } from "@/lib/firebaseClient";
import toast from "react-hot-toast";
import { fcmTokenManager } from "@/lib/fcmTokenManager";

export default function DoctorDashboardPage() {
  const [loading, setLoading] = useState(true);
  const [doctor, setDoctor] = useState<any>(null);
  const [appointments, setAppointments] = useState<any[]>([]);
  const [reviews, setReviews] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  const { t } = useTranslation()
  useEffect(() => {
    async function loadData() {
      try {
        const [profile, appts, revs] = await Promise.all([
          fetchDoctorProfile(),
          fetchDoctorAppointments(),
          fetchDoctorReviews(),
        ]);

        setDoctor(profile);
        setAppointments(appts);
        setReviews(revs);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  if (loading) return <div className="p-6 text-gray-600">{t("loading")}</div>;
  if (error) return <div className="p-6 text-red-500">{error}</div>;

  return (
    <div className="p-6 space-y-6 min-h-screen">
      <h1 className="text-2xl font-semibold text-gray-800">
        {t("welcome", { name: doctor?.name })}      </h1>

      <DoctorStats appointments={appointments} />

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <UpcomingAppointments appointments={appointments} />
        </div>

        <div className="space-y-6">
          <VerificationCard status={doctor?.verificationStatus} />
          <ReviewsSection reviews={reviews} />
        </div>
      </div>
    </div>
  );
}
