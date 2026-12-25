import { NextResponse } from "next/server";
import prisma from "@/lib/db";

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    const doctor = await prisma.doctorProfile.findUnique({
      where: { id },
      include: {
        availabilities: true,
        onlineAvailabilities: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    if (!doctor) {
      return NextResponse.json(
        { success: false, message: "Doctor not found" },
        { status: 404 }
      );
    }

    // Transform data for frontend
    const doctorData = {
      id: doctor.id,
      name: doctor.name,
      category: doctor.category,
      bookingType: "CLINIC", // You can make this dynamic based on your logic
      mobile: doctor.mobile,
      email: doctor.email,
      location: doctor.location,
      yearsExperience: doctor.yearsExperience,
      services: doctor.services,
      verificationStatus: doctor.verificationStatus,
      availabilities: doctor.availabilities,
      onlineAvailabilities: doctor.onlineAvailabilities,
    };

    return NextResponse.json({ success: true, doctor: doctorData });
  } catch (error) {
    console.error("Doctor fetch error:", error);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}