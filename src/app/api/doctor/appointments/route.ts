import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import prisma from "@/lib/db";
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Get doctor ID
  const doctor = await prisma.doctorProfile.findUnique({
    where: { userId: session.user.id },
    select: { id: true },
  });

  if (!doctor) {
    return NextResponse.json({ error: "Doctor profile not found" }, { status: 404 });
  }

  // Get status filter (if any)
  const { searchParams } = new URL(req.url);
  const status = searchParams.get("status");

  const where: any = { doctorId: doctor.id };
  if (status && status !== "all") where.status = status;

  // Fetch bookings + payment info
  const appointments = await prisma.booking.findMany({
    where,
    orderBy: { createdAt: "desc" },
    include: {
      payment: true,
    },
  });

  return NextResponse.json(appointments);
}
