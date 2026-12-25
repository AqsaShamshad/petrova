import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";
import { getDataFromToken } from "@/utils/getDataFromToken";

export async function POST(
  req: NextRequest,
) {
  try {
    const currentUserId = await getDataFromToken(req);
    const { doctorId, satisfied, waitTime, ...rest } = await req.json();

    const doctor = await prisma.doctorProfile.findUnique({
      where: { id: doctorId },
      select: { userId: true },
    });

    if (!doctor) {
      return NextResponse.json({ message: "Doctor not found" }, { status: 404 });
    }

    if (doctor.userId === currentUserId) {
      return NextResponse.json(
        { message: "You cannot review your own profile" },
        { status: 403 }
      );
    }

    const review = await prisma.review.create({
      data: {
        doctorId,
        availabilityId: rest.availabilityId || null,
        satisfied,
        waitTime,
        consultTime: rest.consultTime,
        environmentSatisfied: rest.environmentSatisfied,
        staffSatisfied: rest.staffSatisfied,
        diagnosisSatisfied: rest.diagnosisSatisfied,
        processEasy: rest.processEasy,
        story: rest.story,
        anonymous: rest.anonymous,
      },
    });

    return NextResponse.json({ success: true, review });
  } catch (error) {
    console.error("Error creating review:", error);
    return NextResponse.json(
      { success: false, message: "Failed to create review" },
      { status: 500 }
    );
  }
}
