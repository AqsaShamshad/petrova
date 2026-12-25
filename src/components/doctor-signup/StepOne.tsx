"use client";

import React, { useState } from "react";
import { useFormContext, Controller } from "react-hook-form";
import InputField from "../InputField";
import axios from "axios";
import { signIn } from "next-auth/react";
import toast from "react-hot-toast";

interface StepOneProps {
  onNext: () => void;
}

const StepOne: React.FC<StepOneProps> = ({ onNext }) => {
  const {
    control,
    formState: { errors },
    trigger,
    getValues,
  } = useFormContext();
  const [loading, setLoading] = useState(false);

  const handleContinue = async () => {
    const valid = await trigger([
      "name",
      "mobile",
      "email",
      "password",
      "location",
    ]);
    if (!valid) return;

    try {
      setLoading(true);

      const { name, mobile, email, password, location } = getValues();

      await axios.post("/api/auth/signup", {
        name,
        username: name,
        mobile,
        email,
        password,
        role: "DOCTOR_PENDING",
        currentStep: 2
      });

      const res = await signIn("credentials", {
        redirect: false,
        email,
        password,
      });

      if (res?.error) {
        console.error("Login failed:", res.error);
        return;
      }
      localStorage.setItem("doctorSignupStep", "2");

      const local_object = {
        name, mobile, email, location,
        username: name,
        role: "DOCTOR_PENDING"
      }

      localStorage.setItem("doctor_pending", JSON.stringify(local_object));

      onNext();
    } catch (error: any) {
      const message =
        error?.response?.data?.message || "Something went wrong";

      toast.error(message);
    }
    finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="md:text-2xl text-xl font-bold text-gray-800 dark:text-white">
          Personal Information
        </h2>
        <p className="text-gray-600 text-sm md:text-base dark:text-gray-300 mt-2">
          Tell us about yourself
        </p>
      </div>

      {/* Input Fields - Two per row on desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        {/* Full Name */}
        <Controller
          name="name"
          control={control}
          rules={{ required: "Full Name is required" }}
          render={({ field }) => (
            <div>
              <InputField
                label="Full Name"
                placeholder="Dr. John Smith"
                value={field.value || ""}
                onChange={field.onChange}
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.name.message as string}
                </p>
              )}
            </div>
          )}
        />

        {/* Mobile */}
        <Controller
          name="mobile"
          control={control}
          rules={{ required: "Mobile number is required" }}
          render={({ field }) => (
            <div>
              <InputField
                label="Mobile Number"
                type="tel"
                placeholder="+92 300 1234567"
                value={field.value || ""}
                onChange={field.onChange}
              />
              {errors.mobile && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.mobile.message as string}
                </p>
              )}
            </div>
          )}
        />

        {/* Email */}
        <Controller
          name="email"
          control={control}
          rules={{
            required: "Email is required",
            pattern: { value: /^\S+@\S+$/i, message: "Invalid email" },
          }}
          render={({ field }) => (
            <div>
              <InputField
                label="Email Address"
                type="email"
                placeholder="john.smith@hospital.com"
                value={field.value || ""}
                onChange={field.onChange}
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.email.message as string}
                </p>
              )}
            </div>
          )}
        />

        {/* Location */}
        <Controller
          name="location"
          control={control}
          rules={{ required: "Location is required" }}
          render={({ field }) => (
            <div>
              <InputField
                label="Location"
                placeholder="Islamabad"
                value={field.value || ""}
                onChange={field.onChange}
              />
              {errors.location && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.location.message as string}
                </p>
              )}
            </div>
          )}
        />

        {/* Password - full width row */}
        <div className="md:col-span-2">
          <Controller
            name="password"
            control={control}
            rules={{ required: "Password is required" }}
            render={({ field }) => (
              <div>
                <InputField
                  label="Password"
                  type="password"
                  placeholder="Enter Password"
                  value={field.value ?? ""}
                  onChange={field.onChange}
                />
                {errors.password && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.password.message as string}
                  </p>
                )}
              </div>
            )}
          />
        </div>
      </div>

      {/* Continue Button */}
      <div className="flex justify-end pt-4">
        <button
          type="button"
          onClick={handleContinue}
          disabled={loading}
          className={`px-8 py-3 rounded-lg font-semibold text-white shadow-lg transition-all duration-300 ${loading
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-primary hover:shadow-xl "
            }`}
        >
          {loading ? "Loading..." : "Continue"}
        </button>
      </div>
    </div>
  );
};

export default StepOne;
