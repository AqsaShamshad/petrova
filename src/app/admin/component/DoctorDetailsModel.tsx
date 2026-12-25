"use client";

import React, { useState } from "react";
import Icon from "@/components/Icon";
import toast from "react-hot-toast";
import { fcmTokenManager } from "@/lib/fcmTokenManager";
import { getFcmToken } from "@/lib/firebaseClient";

interface Document {
  id: string;
  url: string;
  uploadedAt: string;
  qualificationId?: string | null;
}

interface Doctor {
  id: string;
  name: string;
  email: string;
  mobile: string;
  location?: string;
  category: string;
  yearsExperience?: number;
  documents: Document[];
  verificationStatus?: string;
}

interface DoctorDetailsModalProps {
  doctor: Doctor;
  onClose: () => void;
  onUpdated?: () => void;
}

const DoctorDetailsModal: React.FC<DoctorDetailsModalProps> = ({
  doctor,
  onClose,
  onUpdated,
}) => {
  const [openVerification, setOpenVerification] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const VAPID_KEY = process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY!;

  // ✅ handle verification API
  const handleVerification = async (status: "APPROVED" | "REJECTED") => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/admin/doctors/${doctor.id}/approve`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "verification", status }
        ),
      });

      if (!res.ok) throw new Error("Failed to update verification status");

      toast.success(`Documents marked as ${status}`);
      setOpenVerification(false);
      onClose();
      onUpdated?.();
      
       await fetch("/api/send-notification", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: "Doctor Payment Approved",
          body: `Payment approved`,
          role: "ADMIN",
        }),
      });

    } catch (err) {
      console.error(err);
      toast.error("Error updating verification status");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* ---------- DOCTOR DETAILS MODAL ---------- */}
      <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
        <div className="bg-white rounded-2xl shadow-xl w-[95%] max-w-3xl max-h-[90vh] overflow-y-auto">
          <div className="flex justify-between items-center border-b p-5">
            <h2 className="text-xl font-semibold text-gray-800">
              Doctor Details
            </h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
              <Icon name="x" size={22} />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <p><span className="font-medium">Name:</span> {doctor.name}</p>
              <p><span className="font-medium">Email:</span> {doctor.email}</p>
              <p><span className="font-medium">Mobile:</span> {doctor.mobile}</p>
              <p><span className="font-medium">Category:</span> {doctor.category}</p>
              {doctor.location && (
                <p><span className="font-medium">Location:</span> {doctor.location}</p>
              )}
              {doctor.yearsExperience && (
                <p><span className="font-medium">Experience:</span> {doctor.yearsExperience} years</p>
              )}
              <p>
                <span className="font-medium">Verification Status:</span>{" "}
                <span
                  className={`px-2 py-1 rounded text-sm ${doctor.verificationStatus === "APPROVED"
                    ? "bg-green-100 text-green-700"
                    : doctor.verificationStatus === "REJECTED"
                      ? "bg-red-100 text-red-700"
                      : "bg-gray-100 text-gray-700"
                    }`}
                >
                  {doctor.verificationStatus || "PENDING"}
                </span>
              </p>
            </div>

            {/* ---------- DOCUMENTS SECTION ---------- */}
            <div className="pt-4">
              <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                <Icon name="file" size={18} className="text-purple-600" />
                Uploaded Documents
              </h3>

              {doctor.documents.length > 0 ? (
                <div className="max-h-60 overflow-y-auto border rounded-lg p-3 space-y-2">
                  {doctor.documents.map((doc) => (
                    <div
                      key={doc.id}
                      className="flex justify-between items-center bg-gray-50 p-2 rounded-lg"
                    >
                      <span className="text-sm text-gray-700">
                        {doc.qualificationId
                          ? `Qualification: ${doc.qualificationId}`
                          : "Document"}
                      </span>
                      <a
                        href={doc.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-purple-600 hover:underline text-sm font-medium"
                      >
                        View
                      </a>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-sm italic">
                  No documents uploaded.
                </p>
              )}
            </div>
          </div>

          {/* ---------- FOOTER ---------- */}
          <div className="border-t border-gray-200 p-6 bg-white flex justify-end gap-3">
            <button
              onClick={() => setOpenVerification(true)}
              className="px-5 py-3 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition font-medium"
            >
              Verify Documents
            </button>
            <button
              onClick={onClose}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition font-medium"
            >
              Close
            </button>
          </div>
        </div>
      </div>

      {/* ---------- DOCUMENT VERIFICATION MODAL ---------- */}
      {openVerification && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-[60]">
          <div className="bg-white p-6 rounded-2xl shadow-lg w-[95%] max-w-md space-y-4 text-center">
            <div className="flex justify-center items-center gap-2">
              <Icon name="check-circle" size={22} className="text-purple-600" />
              <h2 className="text-lg font-semibold text-gray-800">
                Document Verification
              </h2>
            </div>

            <p className="text-gray-600">
              Confirm the document verification status for this doctor.
            </p>

            <div className="flex justify-center gap-4 pt-3">
              <button
                onClick={() => handleVerification("APPROVED")}
                disabled={isLoading}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50"
              >
                Approve
              </button>
              <button
                onClick={() => handleVerification("REJECTED")}
                disabled={isLoading}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50"
              >
                Reject
              </button>
              <button
                onClick={() => setOpenVerification(false)}
                className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default DoctorDetailsModal;
