"use client";

import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";
import { useSearchParams } from "next/navigation";
import VetProfileCard from "../../../components/homepage/VetProfileCard";
import { useTranslation } from "react-i18next";
import toast from "react-hot-toast";
import { categoryOption } from "@/utils/doctorSpecialization";

interface Doctor {
  id: string;
  name: string;
  location: string;
  yearsExperience: number;
  category: string;
  verificationStatus: string;
  services: string[];
  user: {
    avatar?: string;
  };
}

interface Filters {
  category: string;
  sortBy: "experience" | "name" | "verification";
}

export default function SearchPage() {
  const { t } = useTranslation();
  const searchParams = useSearchParams();
  const query = searchParams.toString();

  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState<Filters>({
    category: "",
    sortBy: "experience",
  });

  // 📡 Fetch Data
  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`/api/doctor/search/?${query}`);
        if (res.data?.doctors?.length) {
          setDoctors(res.data.doctors);
        } else {
          setError(t("no_doctors_found"));
        }
      } catch (err) {
        setError(t("fetch_error"));
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (query) fetchDoctors();
  }, [query, t]);

  // 🧮 Derived Values
  const categories = useMemo(
    () => Array.from(new Set(doctors.map((d) => d.category))),
    [doctors]
  );

  const filteredDoctors = useMemo(() => {
    return doctors
      .filter((doctor) => {
        const q = searchQuery.toLowerCase();
        return (
          doctor.name.toLowerCase().includes(q) ||
          doctor.category?.toLowerCase().includes(q) ||
          doctor.location?.toLowerCase().includes(q) ||
          doctor.services?.some((s) => s.toLowerCase().includes(q))
        );
      })
      .filter((doc) => !filters.category || doc.category === filters.category)
      .sort((a, b) => {
        switch (filters.sortBy) {
          case "name":
            return a.name.localeCompare(b.name);
          case "verification":
            return a.verificationStatus.localeCompare(b.verificationStatus);
          default:
            return b.yearsExperience - a.yearsExperience;
        }
      });
  }, [doctors, filters, searchQuery]);

  // 🧩 Render States
  if (loading)
    return (
      <div className="flex flex-col justify-center items-center min-h-screen bg-gray-50">
        <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-gray-500">{t("loading_vets")}</p>
      </div>
    );

  if (error)
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-50">
        <div className="text-center bg-white shadow-lg p-8 rounded-2xl border max-w-md w-full">
          <h2 className="text-xl font-semibold text-red-600 mb-3">
            {t("error")}
          </h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-5 py-2.5 bg-primary text-white rounded-lg hover:bg-primary-dark transition"
          >
            {t("try_again")}
          </button>
        </div>
      </div>
    );

  return (
    <main className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* 🔎 Header */}
        <header className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            {t("find_your_vet")}
          </h1>
          <p className="text-gray-600 text-base">{t("find_your_vet_sub")}</p>
        </header>

        {/* 🎛️ Filters */}
        <SearchFilters
          t={t}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          filters={filters}
          onFilterChange={setFilters}
          categories={categories}
        />

        {/* 📋 Results */}
        <SearchResults t={t} doctors={filteredDoctors} />
      </div>
    </main>
  );
}

// 🎚️ Filters Component
interface FilterProps {
  t: any;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  filters: Filters;
  onFilterChange: (f: Filters) => void;
  categories: string[];
}

function SearchFilters({
  t,
  searchQuery,
  onSearchChange,
  filters,
  onFilterChange,
  categories,
}: FilterProps) {
  return (
    <div className="bg-white border rounded-2xl shadow-sm p-5 mb-10">
      <div className="flex flex-col md:flex-row gap-4 items-center">
        <input
          type="text"
          placeholder={t("search_placeholder")}
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="flex-1 w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition"
        />

        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <select
            value={filters.sortBy}
            onChange={(e) =>
              onFilterChange({
                ...filters,
                sortBy: e.target.value as Filters["sortBy"],
              })
            }
            className="px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary transition"
          >
            <option value="experience">{t("sort_experience")}</option>
            <option value="name">{t("sort_name")}</option>
            <option value="verification">{t("sort_verification")}</option>
          </select>

          <select
            value={filters.category}
            onChange={(e) =>
              onFilterChange({ ...filters, category: e.target.value })
            }
            className="px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary transition"
          >
            <option value="">{t("all_categories")}</option>
            {categoryOption.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>

        </div>
      </div>
    </div>
  );
}

// 📋 Results Grid
function SearchResults({
  t,
  doctors,
}: {
  t: any;
  doctors: Doctor[];
}) {
  if (doctors.length === 0)
    return (
      <div className="text-center bg-white p-10 rounded-2xl border shadow-sm">
        <p className="text-gray-700 font-medium mb-2">
          {t("no_vets_found")}
        </p>
        <p className="text-sm text-gray-500">{t("adjust_filters")}</p>
      </div>
    );

  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {doctors.map((doc) => (
        <VetProfileCard
          key={doc.id}
          id={doc.id}
          name={doc.name}
          location={doc.location}
          experience={doc.yearsExperience}
          imageUrl={doc.user.avatar}
          onBook={() => toast.success(`${t("booking_with")} ${doc.name}`)}
        />
      ))}
    </div>
  );
}
