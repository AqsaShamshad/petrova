"use client"
import React, { useState } from "react";
import DoctorActions from "./DoctorAction";
import DoctorDetailsModal from "./DoctorDetailsModel";

interface Doctor {
  id: string;
  name: string;
  email: string;
  mobile: string;
  location: string;
  category: string;
  yearsExperience: number;
  verificationStatus: string;
  profileStatus: string;
  paymentStatus: string;
  registrationFee: number | null;
  paymentNarration: string | null;
  documents?: Array<{
    id: string;
    url: string;
    uploadedAt: string;
    qualificationId: string | null;
  }>;
  services?: string[];
}

interface DoctorRowProps {
  doctor: Doctor;
  onRefresh?: () => void;
}

export default function DoctorRow({ doctor, onRefresh }: DoctorRowProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "VERIFIED":
      case "APPROVED":
      case "PAID":
        return "bg-primary-light text-primary-dark"; 
      case "PENDING":
      case "PENDING_VERIFICATION":
      case "PENDING_PAYMENT":
        return "bg-accent-yellow text-neutral-charcoal"; 
      case "REJECTED":
        return "bg-error/10 text-error";
      default:
        return "bg-neutral-light text-neutral-charcoal";
    }
  };

  const handleModalClose = () => setIsModalOpen(false);
  const handleDoctorUpdated = () => {
    setIsModalOpen(false);
    onRefresh?.();
  };

  return (
    <>
      <tr className="border-b hover:bg-neutral-light/50 transition">
        <td className="py-3 px-4 capitalize font-medium text-neutral-charcoal">
          {doctor.name}
        </td>
        <td className="py-3 px-4">{doctor.email}</td>
        <td className="py-3 px-4">{doctor.mobile}</td>
        <td className="py-3 px-4">{doctor.location || "-"}</td>

        {/* Verification Status */}
        <td className="py-3 px-4">
          <span
            className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
              doctor.verificationStatus
            )}`}
          >
            {doctor.verificationStatus}
          </span>
        </td>

        {/* Profile Status */}
        <td className="py-3 px-4">
          <span
            className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
              doctor.profileStatus
            )}`}
          >
            {doctor.profileStatus}
          </span>
        </td>

        {/* Payment Status */}
        <td className="py-3 px-4">
          <span
            className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
              doctor.paymentStatus
            )}`}
          >
            {doctor.paymentStatus}
          </span>
        </td>

        {/* Registration Fee */}
        <td className="py-3 px-4 text-center font-medium text-neutral-charcoal">
          {doctor.registrationFee
            ? `Rs. ${doctor.registrationFee.toFixed(0)}`
            : "-"}
        </td>

        {/* View Details Button */}
        <td className="py-3 px-4 text-center">
          <button
            onClick={() => setIsModalOpen(true)}
            className="text-secondary-dark font-medium text-sm px-3 py-1 rounded-lg hover:bg-secondary-light/10 transition"
          >
            View Details
          </button>
        </td>

        {/* Actions */}
        <td className="py-3 px-4 text-center">
          <DoctorActions doctor={doctor} onRefresh={onRefresh} />
        </td>
      </tr>

      {/* Doctor Details Modal */}
      {isModalOpen && (
        <DoctorDetailsModal
          doctor={{ ...doctor, documents: doctor.documents ?? [] }}
          onClose={handleModalClose}
          onUpdated={handleDoctorUpdated}
        />
      )}
    </>
  );
}
