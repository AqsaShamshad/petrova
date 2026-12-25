export const dynamic = "force-dynamic";
export const revalidate = 0;

import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import prisma from "@/lib/db";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const doctor = await prisma.doctorProfile.findUnique({
      where: { userId: session.user.id },
      include: {
        user: {
          select: {
            name: true,
            email: true,
            avatar: true,
          },
        },
      },
    });

    if (!doctor) {
      return NextResponse.json(
        { error: "Doctor profile not found" }, 
        { status: 404 }
      );
    }

    return NextResponse.json({
      id: doctor.id,
      name: doctor.user.name,
      email: doctor.user.email,
      avatar: doctor.user.avatar,
      category: doctor.category,
      location: doctor.location,
      verificationStatus: doctor.verificationStatus,
      yearsExperience: doctor.yearsExperience,
    });
  } catch (error) {
    console.error("❌ /api/doctor/me error:", error);
    return NextResponse.json(
      { error: "Internal server error" }, 
      { status: 500 }
    );
  }
}
