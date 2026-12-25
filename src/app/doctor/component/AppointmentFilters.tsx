import React from "react";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

const statuses = ["all", "pending", "confirmed", "completed"];

export default function AppointmentFilters({ value, onChange }: Props) {
  return (
    <div className="flex items-center gap-2">
      {statuses.map((status) => (
        <button
          key={status}
          onClick={() => onChange(status)}
          className={`px-3 py-1 rounded-md text-sm capitalize border transition-colors ${
            value === status
              ? "bg-blue-600 text-white border-blue-600"
              : "border-gray-300 text-gray-600 hover:bg-gray-100"
          }`}
        >
          {status}
        </button>
      ))}
    </div>
  );
}
