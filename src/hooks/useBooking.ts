"use client";

import { useState } from "react";
import axios from "axios";

export function useBooking() {
  const [loading, setLoading] = useState(false);

  const createBooking = async (bookingData: {
    userId: string;
    doctorId: string;
    type: "ONLINE" | "OFFLINE";
    date: string;
    startTime: string;
    endTime: string;
    fee: number;
  }) => {
    try {
      setLoading(true);
      const res = await axios.post("/api/booking", bookingData);
      return res.data;
    } catch (err: any) {
      console.error("Booking failed", err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { createBooking, loading };
}
