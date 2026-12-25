"use client";
import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import AvailabilitySelector from "./AvailabilitySelector";
import DateTimePicker from "./DateTimePicker";
import toast from "react-hot-toast";

interface Availability {
  id: string;
  days: string[];
  startTime: string;
  endTime: string;
  fee: number;
  address?: string;
}

interface Doctor {
  id: string;
  name: string;
  category: string;
  bookingType: string;
  location: string;
  availabilities: Availability[];
  onlineAvailabilities: Availability[];
}

interface BookingFormProps {
  doctor: Doctor;
}

interface FormValues {
  selectedAvailability: string;
  date: string;
  time: string;
  name: string;
  phone: string;
  outsideCity: boolean;
}

const BookingForm: React.FC<BookingFormProps> = ({ doctor }) => {
  const [step, setStep] = useState(1);
  const { control, handleSubmit, watch, setValue } = useForm<FormValues>({
    defaultValues: {
      selectedAvailability: "",
      date: "",
      time: "",
      name: "",
      phone: "",
      outsideCity: false,
    },
  });

  const selectedAvailability = watch("selectedAvailability");

  const onSubmit = (data: FormValues) => {
    console.log("Booking submitted:", data);
    toast.success("Booking Successful!");
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white rounded-2xl shadow-sm border border-neutral-200 p-6 space-y-8"
    >
      {/* Step 1: Availability Selection */}
      <div>
        <h2 className="text-lg font-semibold text-neutral-800 mb-4">
          1. Select Consultation Type
        </h2>
        <AvailabilitySelector
          doctor={doctor}
          control={control}
          setValue={setValue}
        />
      </div>

      {/* Step 2: Date & Time */}
      {selectedAvailability && (
        <div>
          <h2 className="text-lg font-semibold text-neutral-800 mb-4">
            2. Select Date & Time
          </h2>
          <DateTimePicker control={control} />
        </div>
      )}

      {/* Step 3: Patient Info */}
      {selectedAvailability && (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-neutral-800 mb-2">
            3. Patient Details
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Controller
              name="name"
              control={control}
              rules={{ required: "Patient name is required" }}
              render={({ field }) => (
                <input
                  {...field}
                  placeholder="Patient Name"
                  className="border border-neutral-300 rounded-lg p-3 w-full"
                />
              )}
            />
            <Controller
              name="phone"
              control={control}
              rules={{ required: "Phone number is required" }}
              render={({ field }) => (
                <input
                  {...field}
                  placeholder="Phone Number"
                  className="border border-neutral-300 rounded-lg p-3 w-full"
                />
              )}
            />
          </div>

          <div className="flex items-center space-x-2">
            <Controller
              name="outsideCity"
              control={control}
              render={({ field }) => (
                <input
                  type="checkbox"
                  className="w-4 h-4"
                  checked={field.value}             // ✅ correct binding
                  onChange={(e) => field.onChange(e.target.checked)} // ✅ handle boolean
                  onBlur={field.onBlur}
                  ref={field.ref}
                  name={field.name}
                />
              )}
            />

            <label className="text-sm text-neutral-600">
              Are you booking from outside {doctor.location}?
            </label>
          </div>

          <button
            type="submit"
            className="w-full bg-primary text-white font-semibold py-3 rounded-lg hover:bg-primary/90 transition"
          >
            Book Appointment
          </button>
        </div>
      )}
    </form>
  );
};

export default BookingForm;
