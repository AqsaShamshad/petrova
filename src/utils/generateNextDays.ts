
export type DateOption = {
  value: string; // YYYY-MM-DD
  label: string; // Wed, 24 Jan
};

const WEEKDAY_MAP: Record<string, number> = {
  Sunday: 0,
  Monday: 1,
  Tuesday: 2,
  Wednesday: 3,
  Thursday: 4,
  Friday: 5,
  Saturday: 6,
};

export const generateDayOptions = (
  allowedDays: string[],
  totalOptions = 6
): DateOption[] => {
  const result: DateOption[] = [];
  const allowedDayNumbers = allowedDays
    .map((day) => WEEKDAY_MAP[day])
    .filter((d) => d !== undefined);

  let current = new Date();
  current.setHours(0, 0, 0, 0);

  while (result.length < totalOptions) {
    if (allowedDayNumbers.includes(current.getDay())) {
      result.push({
        value: current.toISOString().split("T")[0], // YYYY-MM-DD
        label: current.toLocaleDateString("en-US", {
          weekday: "short",
          day: "numeric",
          month: "short",
        }),
      });
    }

    current.setDate(current.getDate() + 1);
  }

  return result;
};
