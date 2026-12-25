// /lib/api.ts
export async function fetchDoctorProfile() {
  const res = await fetch("/api/doctor/me", { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch doctor profile");
  return res.json();
}

export async function fetchDoctorAppointments() {
  const res = await fetch("/api/doctor/appointments", { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch appointments");
  return res.json();
}

export async function fetchDoctorReviews() {
  const res = await fetch("/api/doctor/reviews", { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch reviews");
  return res.json();
}
