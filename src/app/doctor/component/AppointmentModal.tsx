import React from "react";

export default function AppointmentModal({ appointment, onClose, onApprove, onReject, loading }: any) {
  const { patientName, phone, type, slotStart, slotEnd, fee, status, payment } = appointment;

  const getStatusColor = (status: string) => {
    switch (status?.toUpperCase()) {
      case "PENDING": return "text-warning bg-yellow-50 border-warning/20";
      case "APPROVED": return "text-success bg-green-50 border-success/20";
      case "REJECTED": return "text-error bg-red-50 border-error/20";
      case "COMPLETED": return "text-primary bg-primary/10 border-primary/20";
      default: return "text-neutral-gray bg-neutral-light border-neutral-gray/20";
    }
  };

  const getPaymentStatusColor = (status: string) => {
    switch (status?.toUpperCase()) {
      case "PENDING": return "text-warning";
      case "PAID": return "text-success";
      case "FAILED": return "text-error";
      default: return "text-neutral-gray";
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 md:p-4 p-1 backdrop-blur-sm transition-opacity duration-200">
      <div
        className="bg-neutral-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto relative transform transition-all duration-200 scale-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-neutral-white border-b border-neutral-light rounded-t-2xl px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="md:text-xl text-lg font-semibold text-neutral-black">
                Appointment Details
              </h2>
              <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(status)} mt-1`}>
                {status}
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-neutral-light hover:bg-neutral-gray/20 text-neutral-gray hover:text-neutral-black transition-all duration-200"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="md:p-6 p-2 md:space-y-6 space-y-3">
          {/* Patient Information */}
          <div className="md:space-y-4 space-y-2">
            <h3 className="text-lg font-semibold text-neutral-black flex items-center gap-2">
              <span className="w-2 h-2 bg-primary rounded-full"></span>
              Patient Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div>
                  <label className="text-xs font-medium text-neutral-gray uppercase tracking-wide">Patient Name</label>
                  <p className="text-sm font-medium text-neutral-black md:mt-1 mt-0">{patientName}</p>
                </div>
                <div>
                  <label className="text-xs font-medium text-neutral-gray uppercase tracking-wide">Phone</label>
                  <p className="text-sm font-medium text-neutral-black md:mt-1 mt-0">{phone}</p>
                </div>
              </div>
              <div className="space-y-3">
                <div>
                  <label className="text-xs font-medium text-neutral-gray uppercase tracking-wide">Appointment Type</label>
                  <p className="text-sm font-medium text-neutral-black md:mt-1 mt-0">{type}</p>
                </div>
                <div>
                  <label className="text-xs font-medium text-neutral-gray uppercase tracking-wide">Fee</label>
                  <p className="text-sm font-medium text-primary md:mt-1 mt-0">PKR {fee}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Appointment Time */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-neutral-black flex items-center gap-2">
              <span className="w-2 h-2 bg-secondary rounded-full"></span>
              Schedule
            </h3>
            <div className="bg-secondary/5 border border-secondary/10 rounded-xl p-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-neutral-gray uppercase tracking-wide">Date</label>
                  <p className="text-sm font-medium text-neutral-black mt-1">
                    {new Date(slotStart).toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                </div>
                <div>
                  <label className="text-xs font-medium text-neutral-gray uppercase tracking-wide">Time</label>
                  <p className="text-sm font-medium text-neutral-black mt-1">
                    {new Date(slotStart).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    {/* -{" "} */}
                    {/* {new Date(slotEnd).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })} */}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Information */}
          {payment && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-neutral-black flex items-center gap-2">
                <span className="w-2 h-2 bg-accent-teal rounded-full"></span>
                Payment Details
              </h3>
              <div className="border border-neutral-light rounded-xl p-4 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-medium text-neutral-gray uppercase tracking-wide">Method</label>
                    <p className="text-sm font-medium text-neutral-black mt-1">{payment.method}</p>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-neutral-gray uppercase tracking-wide">Amount</label>
                    <p className="text-sm font-medium text-primary mt-1">PKR {payment.amount}</p>
                  </div>
                </div>
                <div>
                  <label className="text-xs font-medium text-neutral-gray uppercase tracking-wide">Status</label>
                  <p className={`text-sm font-medium mt-1 ${getPaymentStatusColor(payment.status)}`}>
                    {payment.status}
                  </p>
                </div>

                {payment.receiptUrl && (
                  <div className="mt-3">
                    <label className="text-xs font-medium text-neutral-gray uppercase tracking-wide mb-2 block">Receipt</label>
                    <div className="border-2 border-dashed border-neutral-light rounded-xl p-2 bg-neutral-white">
                      <img
                        src={payment.receiptUrl}
                        alt="Payment Receipt"
                        className="w-full h-48 sm:h-56 object-contain rounded-lg"
                      />
                    </div>
                    <button className="w-full mt-2 text-xs text-secondary hover:text-secondary-dark font-medium py-2 transition-colors">
                      View Full Receipt
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Actions */}
        {payment?.status === "PENDING" && (
          <div className="sticky bottom-0 bg-neutral-white border-t border-neutral-light rounded-b-2xl px-4 py-3">
            <div className="flex flex-col sm:flex-row gap-2">
              <button
                onClick={() => onReject(payment.id)}
                disabled={loading}
                className="flex-1 px-4 py-2 text-sm bg-error text-neutral-white rounded-lg font-medium hover:bg-red-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Rejecting..." : "Reject"}
              </button>

              <button
                onClick={() => onApprove(payment.id)}
                disabled={loading}
                className="flex-1 px-4 py-2 text-sm bg-success text-neutral-white rounded-lg font-medium hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Accepting..." : "Accept"}
              </button>

            </div>
          </div>

        )}
      </div>
    </div>
  );
}