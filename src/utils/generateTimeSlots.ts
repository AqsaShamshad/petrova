export const generateTimeSlots = (
  start: string,
  end: string,
  interval = 30 // minutes
) => {
  const slots: string[] = [];

  const [startHr, startMin] = start.split(":").map(Number);
  const [endHr, endMin] = end.split(":").map(Number);

  let current = new Date();
  current.setHours(startHr, startMin, 0);

  const endTime = new Date();
  endTime.setHours(endHr, endMin, 0);

  while (current < endTime) {
    slots.push(
      `${current.getHours().toString().padStart(2, "0")}:${current
        .getMinutes()
        .toString()
        .padStart(2, "0")}`
    );

    current = new Date(current.getTime() + interval * 60000);
  }

  return slots;
};
