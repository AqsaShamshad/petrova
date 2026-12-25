"use client";

import { useEffect, useState } from "react";

export interface Availability {
  id: string;
  days: string[];
  startTime: string;
  endTime: string;
  fee: number;
  address?: string;
  clinicName?: string | null;
}

export interface Doctor {
  id: string;
  name: string;
  category: string;
  availabilities: Availability[];
  onlineAvailabilities: Availability[];
}

export const useDoctorData = (doctorId: string) => {
  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(`/api/doctor/${doctorId}`);

        if (!response.ok) {
          throw new Error("Failed to load doctor");
        }

        const result = await response.json();

        if (result.success && result.doctor) {
          setDoctor(result.doctor);
        } else {
          throw new Error(result.message || "Doctor not found");
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load doctor");
      } finally {
        setLoading(false);
      }
    };

    if (doctorId) fetchDoctor();
  }, [doctorId]);

  return { doctor, loading, error };
};
