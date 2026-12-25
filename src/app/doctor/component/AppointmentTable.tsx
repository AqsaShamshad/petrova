import React from "react";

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
paymentMethod?:string
}

interface AppointmentTableProps {
  appointments: Appointment[];
  onView: (appointment: Appointment) => void;
}

export default function AppointmentTable({ appointments, onView }: AppointmentTableProps) {
  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "scheduled":
        return "bg-blue-50 text-blue-700 ring-blue-100";
      case "completed":
        return "bg-green-50 text-green-700 ring-green-100";
      case "confirmed":
        return "bg-emerald-50 text-emerald-700 ring-emerald-100";
      case "cancelled":
        return "bg-red-50 text-red-700 ring-red-100";
      default:
        return "bg-gray-50 text-gray-700 ring-gray-100";
    }
  };

  const getPaymentIcon = (method: string) => {
    switch (method.toLowerCase()) {
      case "credit card":
        return "💳";
      case "insurance":
        return "🏥";
      case "cash":
        return "💰";
      case "online":
        return "🌐";
      default:
        return "📝";
    }
  };

  return (
    <div className="bg-neutral-white border border-neutral-light xl:w-[990px] lg:w-[715px] rounded-2xl shadow-sm p-4 md:p-6">
      {/* Table Header */}
      <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Appointments</h2>
            <p className="text-sm text-gray-500 mt-1">
              {appointments.length} appointment{appointments.length !== 1 ? "s" : ""} total
            </p>
          </div>
        </div>
      </div>

      {/* Table Container */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="min-w-[1100px] w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Patient
              </th>
              <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Date & Time
              </th>
              <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Payment
              </th>
              <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {appointments.map((apt) => {
              const appointmentDate = new Date(apt.slotStart);
              const isToday = new Date().toDateString() === appointmentDate.toDateString();
              
              return (
                <tr 
                  key={apt.id} 
                  className="hover:bg-gray-50/80 transition-colors duration-150"
                >
                  {/* Patient Column */}
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="h-9 w-9 rounded-full bg-primary-50 flex items-center justify-center text-primary-700 font-medium">
                        {apt.patientName.charAt(0)}
                      </div>
                      <div className="ml-3">
                        <div className="font-medium text-gray-900">{apt.patientName}</div>
                      </div>
                    </div>
                  </td>

                  {/* Date & Time Column */}
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <div className="font-medium text-gray-900">
                        {isToday ? "Today" : appointmentDate.toLocaleDateString("en-US", { 
                          weekday: "short", 
                          month: "short", 
                          day: "numeric" 
                        })}
                      </div>
                      <div className="text-sm text-gray-500">
                        {appointmentDate.toLocaleTimeString("en-US", { 
                          hour: "2-digit", 
                          minute: "2-digit",
                          hour12: true 
                        })}
                      </div>
                    </div>
                  </td>

                  {/* Payment Column */}
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <span className="mr-2 text-base">{getPaymentIcon(apt.paymentMethod ?? "")}</span>
                      <span className="capitalize font-medium text-gray-700">
                        {apt.paymentMethod}
                      </span>
                    </div>
                  </td>

                  {/* Status Column */}
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ring-1 ring-inset ${getStatusColor(apt.status)}`}>
                      {apt.status.charAt(0).toUpperCase() + apt.status.slice(1)}
                    </span>
                  </td>

                  {/* Actions Column */}
                  <td className="px-6 py-4">
                    <button
                      onClick={() => onView(apt)}
                      className="inline-flex items-center px-4 py-2 text-sm font-medium text-primary-700 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                    >
                      <svg 
                        className="w-4 h-4 mr-2" 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path 
                          strokeLinecap="round" 
                          strokeLinejoin="round" 
                          strokeWidth={2} 
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" 
                        />
                        <path 
                          strokeLinecap="round" 
                          strokeLinejoin="round" 
                          strokeWidth={2} 
                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" 
                        />
                      </svg>
                      View Details
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Table Footer */}
      {appointments.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <p className="text-gray-500 text-lg font-medium">No appointments found</p>
          <p className="text-gray-400 mt-1">Schedule appointments to see them listed here</p>
        </div>
      )}
    </div>
  );
}