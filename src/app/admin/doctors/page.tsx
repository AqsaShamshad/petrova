"use client";

import React, { useEffect, useState, useCallback } from "react";
import Icon from "@/components/Icon";
import SearchBar from "../component/SearchBar";
import DoctorTable from "../component/DoctorTable";
import { useTranslation } from "react-i18next";

export default function DoctorsPage() {
  const [doctors, setDoctors] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const { t } = useTranslation();

  const fetchDoctors = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/doctors?search=${query}`);
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();
      setDoctors(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("❌ Failed to fetch doctors:", err);
      setDoctors([]);
    } finally {
      setLoading(false);
    }
  }, [query]);

  useEffect(() => {
    fetchDoctors();
  }, [fetchDoctors]);

  return (
    <div className="space-y-6">
      {/* 🩺 Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-neutral-black flex items-center gap-2">
          <Icon name="stethoscope" size={22} className="text-primary-dark" />
          {t("doctor")}
        </h1>
      </div>

      {/* 🔍 Search Bar */}
      <SearchBar query={query} setQuery={setQuery} />

      {/* 📋 Table */}
      <DoctorTable
        doctors={doctors}
        loading={loading}
        onRefresh={fetchDoctors} 
      />
    </div>
  );
}
