"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import Icon from "@/components/Icon";
import DoctorDetailsModal from "./DoctorDetailsModel";
import { getFcmToken } from "@/lib/firebaseClient";
import { fcmTokenManager } from "@/lib/fcmTokenManager";

interface Doctor {
  id: string;
  name: string;
  email: string;
  mobile: string;
  location?: string;
  category: string;
  profileStatus: string;
  paymentStatus: string;
  registrationFee: number | null;
  paymentNarration: string | null;
  documents?: any[];
}

interface DoctorActionsProps {
  doctor: Doctor;
  onRefresh?: () => void;
}

interface PaymentFormData {
  amount: number;
  narration: string;
}

const DoctorActions: React.FC<DoctorActionsProps> = ({ doctor, onRefresh }) => {
  const [openPayment, setOpenPayment] = useState(false);
  const [openVerification, setOpenVerification] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const VAPID_KEY = process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY!;

  // 🆕 Modal for doctor details
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleModalClose = () => setIsModalOpen(false);
  const handleDoctorUpdated = () => {
    onRefresh?.();
    setIsModalOpen(false);
  };

  // ---------------- React Hook Form Setup ----------------
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PaymentFormData>();

  // ---------------- PAYMENT APPROVAL ----------------
  const handlePaymentApproval = async (data: PaymentFormData) => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/admin/doctors/${doctor.id}/approve`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "payment",
          amount: data.amount,
          narration: data.narration,
        }),
      });

      if (!res.ok) throw new Error("Failed to approve payment");

      toast.success("Payment approved successfully");
      onRefresh?.();
      setOpenPayment(false);
      reset();

      // await fetch("/api/send-notification", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({
      //     title: "Doctor Payment Approved",
      //     body: `Payment approved`,
      //     role: "ADMIN",
      //   }),
      // });


    } catch (error) {
      console.error(error);
      toast.error("Error approving payment");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* ---------- ACTION BUTTONS ---------- */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setIsModalOpen(true)}
          className="text-blue-600 hover:text-blue-700 transition block lg:hidden"
          title="View Details"
        >
          <Icon name="eye" size={22} />
        </button>

        {/* Payment Approval */}
        <button
          onClick={() => setOpenPayment(true)}
          className="text-green-600 hover:text-green-700 transition"
          title="Approve Payment"
        >
          <Icon name="dollar-sign" size={22} />
        </button>

        {isLoading && <Icon name="loader" className="animate-spin text-gray-400" size={20} />}
      </div>

      {/* ---------- PAYMENT APPROVAL MODAL ---------- */}
      {openPayment && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-2xl shadow-lg w-[95%] max-w-md space-y-4">
            <div className="flex items-center gap-2">
              <Icon name="dollar-sign" size={22} className="text-green-600" />
              <h2 className="text-lg font-semibold text-gray-800">Approve Payment</h2>
            </div>

            <form onSubmit={handleSubmit(handlePaymentApproval)} className="space-y-3">
              <div>
                <input
                  type="number"
                  placeholder="Enter Amount"
                  {...register("amount", { required: "Amount is required", min: 1 })}
                  className="border p-2 rounded-lg w-full"
                />
                {errors.amount && (
                  <p className="text-red-500 text-sm mt-1">{errors.amount.message}</p>
                )}
              </div>

              <div>
                <input
                  type="text"
                  placeholder="Enter Narration"
                  {...register("narration", { required: "Narration is required" })}
                  className="border p-2 rounded-lg w-full"
                />
                {errors.narration && (
                  <p className="text-red-500 text-sm mt-1">{errors.narration.message}</p>
                )}
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setOpenPayment(false);
                    reset();
                  }}
                  className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50"
                >
                  {isLoading ? "Processing..." : "Approve"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 🆕 Doctor Details Modal */}
      {isModalOpen && (
        <DoctorDetailsModal
          doctor={{ ...doctor, documents: doctor.documents ?? [] }}
          onClose={handleModalClose}
          onUpdated={handleDoctorUpdated}
        />
      )}
    </>
  );
};

export default DoctorActions;
