"use client";

import Select from "react-select";
import { useMemo } from "react";
type SelectOption = {
  value: string;
  label: string;
};

interface Props {
  slots: string[];               // Available time slots
  selectedDate: string | null;   // Selected date (YYYY-MM-DD)
  selectedSlot: string | null;   // Selected time slot
  onDateSelect: (date: string) => void;
  onSlotSelect: (slot: string) => void;
  dateOptions:SelectOption[]
}

export default function TimeSlotSelector({
  slots,
  selectedDate,
  selectedSlot,
  onDateSelect,
  onSlotSelect,
  dateOptions,
}: Props) {
  const selectedDateOption = selectedDate
    ? dateOptions.find((d) => d.value === selectedDate) ?? null
    : null;

  const slotOptions: SelectOption[] = slots.map((s) => ({
    value: s,
    label: s,
  }));

  const selectedSlotOption = selectedSlot
    ? slotOptions.find((s) => s.value === selectedSlot) ?? null
    : null;

  return (
    <div className="mt-6 space-y-4">
      <h3 className="font-semibold">Select Date & Time</h3>

      <div>
        <label className="block text-sm mb-1">Select Date</label>
        <Select
          options={dateOptions}
          value={selectedDateOption}
          onChange={(option) => onDateSelect(option?.value ?? "")}
          placeholder="Choose a date"
        />
      </div>

      <div>
        <label className="block text-sm mb-1">Select Time</label>
        <Select
          options={slotOptions}
          value={selectedSlotOption}
          onChange={(option) => onSlotSelect(option?.value ?? "")}
          placeholder="Choose a time"
          isDisabled={!selectedDate}
        />
      </div>
    </div>
  );
}

