"use client"
import React from "react";
import DoctorActions from "./DoctorAction";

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
}

interface DoctorCardProps {
  doctor: Doctor;
}

export default function DoctorCard({ doctor }: DoctorCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "VERIFIED":
        return "bg-green-100 text-green-700";
      case "PENDING":
        return "bg-yellow-100 text-yellow-700";
      case "REJECTED":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <div className="bg-white border border-neutral-200 rounded-xl shadow-sm p-4 space-y-3">
      {/* Header with Name and Status */}
      <div className="flex justify-between items-start">
        <h3 className="font-semibold text-neutral-black capitalize text-lg">
          {doctor.name}
        </h3>
        <span
          className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(
            doctor.verificationStatus
          )}`}
        >
          {doctor.verificationStatus}
        </span>
      </div>

      {/* Doctor Details */}
      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-neutral-gray font-medium">Email:</span>
          <span className="text-neutral-black">{doctor.email}</span>
        </div>
        
        <div className="flex justify-between">
          <span className="text-neutral-gray font-medium">Mobile:</span>
          <span className="text-neutral-black">{doctor.mobile}</span>
        </div>
        
        <div className="flex justify-between">
          <span className="text-neutral-gray font-medium">Location:</span>
          <span className="text-neutral-black">{doctor.location || "-"}</span>
        </div>
        
        <div className="flex justify-between">
          <span className="text-neutral-gray font-medium">Category:</span>
          <span className="text-neutral-black capitalize">{doctor.category}</span>
        </div>
        
        <div className="flex justify-between">
          <span className="text-neutral-gray font-medium">Experience:</span>
          <span className="text-neutral-black">{doctor.yearsExperience} yrs</span>
        </div>
      </div>

      {/* Actions */}
      <div className="pt-2 border-t border-neutral-100">
        <DoctorActions doctor={doctor} />
      </div>

      
    </div>
  );
}