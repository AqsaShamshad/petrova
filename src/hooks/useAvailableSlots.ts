"use client";

import { useCallback, useEffect, useState } from "react";
import { Availability, Doctor } from "./useDoctorData";

export const useAvailableSlots = (
  doctor: Doctor | null,
  selectedDate: string,
  selectedAvailability: Availability | null
) => {
  const [availableDates, setAvailableDates] = useState<string[]>([]);
  const [availableSlots, setAvailableSlots] = useState<string[]>([]);

  const generateAvailableDates = useCallback((availabilities: Availability[]) => {
    const today = new Date();
    const dates: string[] = [];

    for (let i = 0; i < 14; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      const dayName = date.toLocaleDateString("en-US", { weekday: "long" });

      if (availabilities.some((a) => a.days.includes(dayName))) {
        dates.push(date.toISOString().split("T")[0]);
      }
    }

    setAvailableDates(dates);
  }, []);

  const generateTimeSlots = useCallback(
    (dateString: string, availability: Availability) => {
      const date = new Date(dateString);
      const dayName = date.toLocaleDateString("en-US", { weekday: "long" });

      if (!availability.days.includes(dayName)) {
        setAvailableSlots([]);
        return;
      }

      const slots: string[] = [];
      const [startHour, startMinute] = availability.startTime.split(":").map(Number);
      const [endHour, endMinute] = availability.endTime.split(":").map(Number);

      let current = new Date(date);
      current.setHours(startHour, startMinute, 0);
      const end = new Date(date);
      end.setHours(endHour, endMinute, 0);

      while (current < end) {
        slots.push(current.toISOString());
        current.setMinutes(current.getMinutes() + 30);
      }

      setAvailableSlots(slots);
    },
    []
  );

  useEffect(() => {
    if (doctor?.availabilities) generateAvailableDates(doctor.availabilities);
  }, [doctor, generateAvailableDates]);

  useEffect(() => {
    if (selectedDate && selectedAvailability) {
      generateTimeSlots(selectedDate, selectedAvailability);
    } else {
      setAvailableSlots([]);
    }
  }, [selectedDate, selectedAvailability, generateTimeSlots]);

  return { availableDates, availableSlots };
};
