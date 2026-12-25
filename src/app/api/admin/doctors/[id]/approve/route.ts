import prisma from "@/lib/db";
import { NextResponse } from "next/server";
import { sendNotificationToDoctor } from "@/lib/notificationService"; 
export const dynamic = "force-dynamic";

export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await req.json();
    const { type } = body;

    let updatedDoctor;

    // ---------------- PAYMENT APPROVAL ----------------
    if (type === "payment") {
      const { amount, narration, commissionRate } = body;

      updatedDoctor = await prisma.doctorProfile.update({
        where: { id: params.id },
        data: {
          registrationFee: parseFloat(amount),
          paymentNarration: narration,
          commissionRate: commissionRate ? parseFloat(commissionRate) : null,
          paymentStatus: "PAID",
        },
        include: { user: true },
      });
    }

    // ---------------- DOCUMENT VERIFICATION ----------------
    else if (type === "verification") {
      const { status } = body; // APPROVED | REJECTED | PENDING

      updatedDoctor = await prisma.doctorProfile.update({
        where: { id: params.id },
        data: {
          profileStatus: status,
        },
        include: { user: true },
      });
    }

    else {
      return NextResponse.json(
        { success: false, error: "Invalid update type" },
        { status: 400 }
      );
    }

    const doctor = await prisma.doctorProfile.findUnique({
      where: { id: params.id },
      include: { user: true },
    });

    if (!doctor) {
      return NextResponse.json(
        { success: false, error: "Doctor not found" },
        { status: 404 }
      );
    }

    if (doctor.paymentStatus === "PAID" && doctor.profileStatus === "APPROVED") {
      await prisma.doctorProfile.update({
        where: { id: doctor.id },
        data: { verificationStatus: "VERIFIED" },
      });

      await prisma.user.update({
        where: { id: doctor.userId },
        data: { role: "DOCTOR" },
      });

      await sendNotificationToDoctor(
        doctor.userId,
        "Profile Approved 🎉",
        "Your doctor profile has been approved! You can now access your dashboard.",
        { link: `/doctor` }
      );
    }

    return NextResponse.json({ success: true, doctor: updatedDoctor });
  } catch (error) {
    console.error("Doctor update failed:", error);
    return NextResponse.json(
      { success: false, error: "Unable to update doctor" },
      { status: 500 }
    );
  }
}
