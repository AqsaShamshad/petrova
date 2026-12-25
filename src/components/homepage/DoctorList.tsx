"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import VetProfileCard from "./VetProfileCard";
import { useTranslation } from "react-i18next";
import Link from "next/link";
import toast from "react-hot-toast";

interface Doctor {
  id: string;
  name: string;
  location: string;
  experience: number;
  rating: number;
  avatar?: string;
}

export default function DoctorsList() {
  const { t } = useTranslation();
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [limit] = useState(5);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`/api/onboarding/doctor?page=${page}&limit=${limit}`);
        if (res.data.success) {
          const formatted = res.data.doctors.map((doc: any) => ({
            id: doc.id,
            name: doc.user?.name || "Unknown",
            location: doc?.location || "Not specified",
            experience: doc.yearsExperience || 0,
            rating: doc.rating ?? 0,
            avatar: doc?.user?.avatar,
          }));
          setDoctors(formatted);
        } else {
          setError(t("errorFailedLoad"));
        }
      } catch (err) {
        console.error("❌ Error fetching doctors:", err);
        setError(t("errorFetch"));
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, [page, t]);

if (loading) {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="text-center py-8 md:py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
        <div className="h-8 w-48 bg-gray-300 rounded-lg mx-auto animate-pulse"></div>
        <div className="h-4 w-72 bg-gray-200 rounded-lg mx-auto mt-4 animate-pulse"></div>
      </div>

      <div className="grid md:gap-6 gap-1 grid-cols-2 md:grid-cols-3 xl:grid-cols-4 md:px-4 px-1 lg:px-8 pb-8">
        {[...Array(4)].map((_, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-md p-4 animate-pulse"
          >
            <div className="w-full h-28 bg-gray-200 rounded-lg"></div>

            <div className="mt-4 h-4 bg-gray-300 rounded w-3/4"></div>
            <div className="mt-2 h-3 bg-gray-200 rounded w-1/2"></div>

            <div className="mt-4 h-8 bg-gray-300 rounded w-full"></div>
          </div>
        ))}
      </div>
    </div>
  );
}

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-red-500">{error}</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header Section */}
      <div className="text-center py-8 md:py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl lg:text-4xl font-bold text-gray-900 md:mb-4">
          {t("vetProfilesTitle")}
        </h1>
        <p className="md:text-lg text-sm text-gray-600 max-w-3xl mx-auto leading-relaxed">
          {t("vetProfilesDesc")}
        </p>
      </div>

      {/* Vet Profiles Grid */}
      <div className="grid md:gap-6 gap-1 grid-cols-2 md:grid-cols-3 xl:grid-cols-4 md:px-4 px-1 lg:px-8 pb-8">
        {doctors.length > 0 ? (
          doctors.map((doctor) => (
            <VetProfileCard
              key={doctor.id}
              id={doctor.id}
              name={doctor.name}
              location={doctor.location}
              experience={doctor.experience}
              // rating={doctor.rating}
              imageUrl={doctor.avatar || "https://via.placeholder.com/150"}
              onBook={() => toast.success(`${t("bookAppointmentWith")} ${doctor.name}`)}
              onViewProfile={() => toast.success(`${t("viewProfileOf")} ${doctor.name}`)}
            />
          ))
        ) : (
          <div className="col-span-full text-center py-12">
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              {t("noVetsFound")}
            </h3>
            <p className="text-gray-500">{t("adjustFilters")}</p>
          </div>
        )}
      </div>

      {/* View All Button */}
      <div className="flex justify-center pb-12">
        <Link href="/all-doctor">
          <button
            className="bg-primary text-white px-6 py-3 rounded-xl font-semibold shadow-md 
                       hover:bg-primary/90 transition-all duration-300"
          >
            {t("viewAllDoctors")}
          </button>
        </Link>
      </div>
    </div>
  );
}
