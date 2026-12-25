import React from "react";
import { Controller } from "react-hook-form";

interface Props {
  control: any;
}

const DateTimePicker: React.FC<Props> = ({ control }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <Controller
        name="date"
        control={control}
        rules={{ required: "Please select a date" }}
        render={({ field }) => (
          <input
            type="date"
            {...field}
            className="border border-neutral-300 rounded-lg p-3 w-full"
          />
        )}
      />

      <Controller
        name="time"
        control={control}
        rules={{ required: "Please select a time" }}
        render={({ field }) => (
          <input
            type="time"
            {...field}
            className="border border-neutral-300 rounded-lg p-3 w-full"
          />
        )}
      />
    </div>
  );
};

export default DateTimePicker;
