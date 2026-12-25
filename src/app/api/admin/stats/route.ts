import { NextResponse } from "next/server";
import prisma from "@/lib/db";
export const dynamic = "force-dynamic";

export async function GET() {
  const [
    users,
    doctors,
    verifiedDoctors,
    bookings,
    pendingDoctors,
  ] = await Promise.all([
    prisma.user.count(),
    prisma.doctorProfile.count(),
    prisma.doctorProfile.count({ where: { verificationStatus: "VERIFIED" } }),
    prisma.booking.count(),
    prisma.doctorProfile.count({ where: { verificationStatus: "PENDING" } }),
  ]);

  return NextResponse.json({
    totalUsers: users,
    totalDoctors: doctors,
    verifiedDoctors,
    totalBookings: bookings,
    pendingDoctors,
  });
}
