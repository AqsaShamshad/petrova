"use client";

import { useParams, useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";
import { useState } from "react";

import { fcmTokenManager } from "@/lib/fcmTokenManager";
import { getFcmToken } from "@/lib/firebaseClient";

import { useDoctorData, Availability } from "@/hooks/useDoctorData";
import LoadingState from "@/components/book-appointment/LoadingState";
import ErrorState from "@/components/book-appointment/ErrorState";
import ClinicCard from "@/components/book-appointment/ClinicCard";
import OnlineAvailabilityCard from "@/components/book-appointment/OnlineAvailabilityCard";
import TimeSlotSelector from "@/components/book-appointment/TimeSlotSelector";
import FormField from "@/components/book-appointment/FormField";

import { generateTimeSlots } from "@/utils/generateTimeSlots";
import { generateDayOptions } from "@/utils/generateNextDays";
import AuthModal from "@/components/AuthModal";
import { useSession } from "next-auth/react";
import BookingHint from "@/components/auth/Bookinghint";
import LoginModal from "@/components/auth/LoginModel";

type DateOption = {
  value: string;
  label: string;
};

export default function BookAppointmentPage() {
  const { t } = useTranslation();
  const router = useRouter();
  const params = useParams();
  const doctorId = params.id as string;
    const { data: session } = useSession();

  const [showLogin, setShowLogin] = useState(false);
const [pendingSubmit, setPendingSubmit] = useState(false);

  const VAPID_KEY = process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY!;

  const { doctor, loading, error } = useDoctorData(doctorId);

  // STATE
  const [selectedClinic, setSelectedClinic] = useState<Availability | null>(null);
  const [selectedOnline, setSelectedOnline] = useState<any | null>(null);
  const [availableSlots, setAvailableSlots] = useState<string[]>([]);
  const [availableDays, setAvailableDays] = useState<DateOption[]>([]);;
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      slot: "",
      patientName: "",
      phone: "",
      date: "",
    },
  });

  // Extract doctor availability
  const { availabilities, onlineAvailabilities } = doctor || {};

  // --------------------------------------------------------------------------
  // ✔ CLINIC SELECT
  const handleClinicSelect = (availability: Availability) => {
    setSelectedOnline(null); // clear online selection
    setSelectedClinic(availability);
    // generate slots
    const days = generateDayOptions(availability.days)
    const slots = generateTimeSlots(availability.startTime, availability.endTime);
    setAvailableSlots(slots);
    setAvailableDays(days)
    setValue("slot", "");

  };

  // --------------------------------------------------------------------------
  // ✔ ONLINE SELECT
  const handleOnlineSelect = (availability: Availability) => {
    setSelectedClinic(null); // clear clinic selection

    const onlineSelection = {
      type: "ONLINE",
      startTime: availability.startTime,
      endTime: availability.endTime,
      fee: availability.fee,
      id: availability.id,
      days: availability.days,
    };

    setSelectedOnline(onlineSelection);

    const days = generateDayOptions(availability.days);
    const slots = generateTimeSlots(
      availability.startTime,
      availability.endTime
    );

    setAvailableSlots(slots);
    setAvailableDays(days);
    setValue("slot", "");
  };


  const buildDateTime = (dateString: string, timeString: string) => {
    const [year, month, day] = dateString.split("-").map(Number);
    const [hour, minute] = timeString.split(":").map(Number);
    return new Date(year, month - 1, day, hour, minute, 0, 0);
  };

  const onSubmit = async (data: any) => {
    if (!session?.user) {
      setShowLogin(true);
      setPendingSubmit(true)
      return;
    }
    
    if (!selectedClinic && !selectedOnline) {
      toast.error("Please select Clinic or Online availability");
      return;
    }

    if (!selectedDate) {
      toast.error("Please select a date");
      return;
    }

    if (!selectedSlot) {
      toast.error("Please select a time slot");
      return;
    }

    const slotStart = buildDateTime(selectedDate, selectedSlot);

    const payload = selectedClinic
      ? {
        type: "CLINIC",
        doctorId,
        availabilityId: selectedClinic.id,
        slotStart: slotStart.toISOString(),  // keep in ISO format
        date: selectedDate,                  // <-- add date here
        fee: selectedClinic.fee,
        patientName: data.patientName,
        phone: data.phone,
      }
      : {
        type: "ONLINE",
        doctorId,
        availabilityId: selectedOnline.id,
        day: selectedOnline.day,
        slotStart: slotStart.toISOString(),
        date: selectedDate,
        fee: selectedOnline.fee,
        patientName: data.patientName,
        phone: data.phone,
        paymentMethod: "MANUAL",
      };

    try {
      setSubmitting(true);

      const res = await fetch("/api/booking", {
        method: "POST",
        body: JSON.stringify(payload),
        headers: { "Content-Type": "application/json" },
      });

      const result = await res.json();

      if (result.success) {
        reset();

        setSelectedClinic(null);
        setSelectedOnline(null);
        setSelectedDate(null);
        setSelectedSlot(null);
        setAvailableSlots([]);
        setAvailableDays([]);

        toast.success(t("appointmentBookedSuccess"));

        router.push(`/payment/${result.booking.id}`);
      }
      else {
        toast.error(result.message || t("bookingFailed"));
      }
    } catch (err) {
      toast.error(t("somethingWentWrong"));
    } finally {
      setSubmitting(false);
    }
  };



  // --------------------------------------------------------------------------

  if (loading) return <LoadingState message={t("loadingDoctorDetails")} />;
  if (error || !doctor)
    return (
      <ErrorState
        message={error || t("doctorNotFoundMessage")}
        onRetry={() => window.location.reload()}
      />
    );

  // --------------------------------------------------------------------------

  return (
    <div className="min-h-screen bg-neutral-light py-6">
      <div className="max-w-4xl mx-auto bg-white shadow rounded-xl p-6">
        <h2 className="text-2xl font-semibold">{t("appointmentDetails")}</h2>
        <p className="text-neutral-gray mb-6">{t("fillInformationToBook")}</p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">

          {/* ---------------- CLINIC AVAILABILITIES ---------------- */}
          {availabilities?.map((clinic, i) => (
            <ClinicCard
              key={i}
              availability={clinic}
              isSelected={selectedClinic === clinic}
              onSelect={() => handleClinicSelect(clinic)}
            />
          ))}

          {/* ---------------- ONLINE AVAILABILITIES ---------------- */}
          {onlineAvailabilities?.map((slot, i) => (
            <OnlineAvailabilityCard
              key={i}
              availability={slot}
              isSelected={
                selectedOnline?.startTime === slot.startTime &&
                selectedOnline?.endTime === slot.endTime
              }
              onSelect={() => handleOnlineSelect(slot)}
            />
          ))}

          {/* ---------------- TIME SLOTS ---------------- */}
          <TimeSlotSelector
            slots={availableSlots}
            selectedDate={selectedDate}
            selectedSlot={selectedSlot}
            dateOptions={availableDays}
            onDateSelect={(date) => {
              setSelectedDate(date);
              setValue("date", date);
            }}
            onSlotSelect={(slot) => {
              setSelectedSlot(slot);
              setValue("slot", slot);
            }}
          />


          {/* ---------------- PATIENT INFO ---------------- */}
          <section className="grid md:grid-cols-2 gap-6 bg-neutral-light p-6 rounded-xl">
            <FormField label={t("patientFullName")} required>
              <input
                {...register("patientName", { required: t("patientNameRequired") })}
                className="border p-3 rounded-xl w-full"
              />
            </FormField>

            <FormField label={t("phoneNumber")} required>
              <input
                {...register("phone", { required: t("phoneRequired") })}
                className="border p-3 rounded-xl w-full"
              />
            </FormField>
          </section>



          <button
            type="submit"
            disabled={submitting}
            className={`
    w-full p-4 rounded-xl font-semibold text-white transition-all duration-300
    ${submitting
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-primary hover:bg-primary-dark active:scale-95 shadow-md"} // Enabled state
  `}
          >
            {submitting ? t("bookingAppointment") : t("confirmAppointment")}
          </button>

        </form>
        
      </div>
   {!session?.user && (
        <BookingHint onLoginClick={() => setShowLogin(true)} />
      )}

    <LoginModal
  open={showLogin}
  onClose={() => setShowLogin(false)}
  onSuccess={() => {
    setShowLogin(false);

    if (pendingSubmit) {
      setPendingSubmit(false);
      handleSubmit(onSubmit)(); // ✅ resume SAME form
    }
  }}
/>

    </div>
    
  );
}
