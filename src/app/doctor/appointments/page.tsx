"use client";

import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import AppointmentFilters from "../component/AppointmentFilters";
import AppointmentTable from "../component/AppointmentTable";
import AppointmentCard from "../component/AppointmentCard";
import AppointmentModal from "../component/AppointmentModal";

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


export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState<Appointment | null>(null);
const [actionLoading, setActionLoading] = useState(false);

  const fetchAppointments = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch(`/api/doctor/appointments?status=${filter}`);
      const data = await res.json();
      setAppointments(data);
    } catch (err) {
      console.error("Error fetching appointments:", err);
      toast.error("Failed to load appointments");
    } finally {
      setLoading(false);
    }
  }, [filter]);


  useEffect(() => {
    fetchAppointments();
  }, [filter]);

  // 🔹 Actions
const handleApprove = async (paymentId: string) => {
  try {
    setActionLoading(true);

    const res = await fetch(`/api/payment/verify`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        paymentId,
        action: "APPROVE",
      }),
    });

    const data = await res.json();

    if (!data.success) {
      return toast.error(data.message || "Approval failed");
    }

    toast.success("Payment approved successfully");
    fetchAppointments();
    setSelected(null);
  } catch {
    toast.error("Error approving payment");
  } finally {
    setActionLoading(false);
  }
};

 const handleReject = async (paymentId: string) => {
  try {
    setActionLoading(true);

    const res = await fetch(`/api/payment/verify`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        paymentId,
        action: "REJECT",
      }),
    });

    const data = await res.json();

    if (!data.success) {
      return toast.error(data.message || "Reject failed");
    }

    toast.success("Payment rejected successfully");
    fetchAppointments();
    setSelected(null);
  } catch {
    toast.error("Error rejecting payment");
  } finally {
    setActionLoading(false);
  }
};



  return (
    <div className="xl:p-6 lg:p-2 p-2 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="md:text-2xl text-xl font-semibold text-neutral-black">Appointments</h1>
        {/* <AppointmentFilters value={filter} onChange={setFilter} /> */}
      </div>

      {/* Data */}
      {loading ? (
        <p className="text-neutral-gray">Loading appointments...</p>
      ) : appointments.length === 0 ? (
        <p className="text-neutral-gray">No appointments found.</p>
      ) : (
        <>
          {/* Desktop Table */}
          <div className="hidden lg:block">
            <AppointmentTable appointments={appointments} onView={setSelected} />
          </div>

          {/* Mobile Cards */}
          <div className="block lg:hidden space-y-4">
            {appointments.map((apt) => (
              <AppointmentCard key={apt.id} appointment={apt} 
      onView={setSelected}   />
            ))}
          </div>
        </>
      )}

      {/* Modal */}
      {selected && (
        <AppointmentModal
          appointment={selected}
          onClose={() => setSelected(null)}
          onApprove={handleApprove}
          onReject={handleReject}
              loading={actionLoading}

        />
      )}
    </div>
  );
}
