import { NextResponse } from "next/server";
import prisma from "@/lib/db";

interface Params {
  params: { id: string };
}

export async function GET(req: Request, { params }: Params) {
  try {
    const { id } = params;

    const doctor = await prisma.doctorProfile.findUnique({
      where: { id },
      include: {
        user: {
          select: { id: true, name: true, email: true, avatar: true },
        },
        qualifications: {
          include: { images: true },
        },
        experiences: true,
        documents: true,
        availabilities: true,
        onlineAvailabilities: true,

        reviews: {
          include: {
            availability: true, // optional, to show which slot it was for
          },
          orderBy: { submittedAt: "desc" }, // latest first
        },
      },
    });

    if (!doctor) {
      return NextResponse.json(
        { success: false, message: "Doctor not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, doctor }, { status: 200 });
  } catch (error) {
    console.error("Error fetching doctor by ID:", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch doctor" },
      { status: 500 }
    );
  }
}
