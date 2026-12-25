"use client";

import { useState } from "react";
import axios from "axios";
import Icon from "@/components/Icon";
import { useTranslation } from "react-i18next";

export interface Appointment {
  id: string;
  patientName: string;
  phone: string;
  slotStart: string;
  slotEnd: string;
  fee: number;
  status: "PAYMENT_PENDING" | "CONFIRMED" | "REJECTED" | "CANCELLED";
  paymentStatus: "VERIFIED" | "PAYMENT_PENDING" | "REJECTED";
  receiptUrl?: string;
  payment?: {
    id: string;
    method: string;
    status: string;
    amount: number;
    receiptUrl: string;
  };
}


export default function AppointmentCard({ appointment, onView }: { appointment: Appointment, onView?: (appointment: Appointment) => void }) {
  const { t } = useTranslation();
  const [paymentStatus, setPaymentStatus] = useState(appointment.paymentStatus);
  const [status, setStatus] = useState(appointment.status);
  const [loading, setLoading] = useState(false);

  return (
    <div className="border rounded-xl p-4 shadow-sm hover:shadow-md transition-all bg-white">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-medium text-lg">{appointment.patientName}</h3>
        <span
          className={`text-sm font-medium capitalize px-2 py-1 rounded-md ${status === "PAYMENT_PENDING"
              ? "bg-yellow-100 text-yellow-700"
              : status === "CONFIRMED"
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
        >
          {t(status)}
        </span>
      </div>

      <p className="text-sm text-gray-600 mb-1 flex items-center">
        <Icon name="phone" size={16} className="mr-2 text-gray-500" />
        {appointment.phone}
      </p>

      <p className="text-sm text-gray-600 mb-1 flex items-center">
        <Icon name="calendar" size={16} className="mr-2 text-gray-500" />
        {new Date(appointment.slotStart).toLocaleString()}
        {/* —{" "}
        {new Date(appointment.slotEnd).toLocaleTimeString()} */}
      </p>

      <p className="text-sm text-gray-600 mb-1 flex items-center">
        <Icon name="credit-card" size={16} className="mr-2 text-gray-500" />
        {t("fee")}: <span className="ml-1 font-medium">Rs {appointment.fee}</span>
      </p>

      {appointment.receiptUrl && (
        <div className="mt-2">
          <a
            href={appointment.receiptUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-blue-600 underline"
          >
            {t("viewReceipt")}
          </a>
        </div>
      )}

      {/* Payment status display */}
      <div className="mt-3 flex items-center justify-between">
        {/* {paymentStatus === "VERIFIED" ? (
          <span className="flex items-center text-green-600 text-sm font-medium">
            <Icon name="check-circle" size={16} className="mr-1" />
            {t("paymentVerified")}
          </span>
        ) : paymentStatus === "REJECTED" ? (
          <span className="flex items-center text-red-600 text-sm font-medium">
            <Icon name="x-circle" size={16} className="mr-1" />
            {t("paymentRejected")}
          </span>
        ) : (
          <span className="flex items-center text-yellow-600 text-sm font-medium">
            <Icon name="alert-circle" size={16} className="mr-1" />
            {t("paymentPending")}
          </span>
        )} */}

        {/* {paymentStatus === "PAYMENT_PENDING" && ( */}
        <div className="flex items-center gap-2">
          <button
            disabled={loading}
            onClick={() => onView?.(appointment)}
            className="flex items-center gap-1 text-sm font-medium text-green-600 hover:text-green-700 hover:underline disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Icon name="eye" size={16} />
            <span>{t("view")}</span>
          </button>
        </div>

        {/* )} */}
      </div>
    </div>
  );
}
