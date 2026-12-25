import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    const { paymentId, action, reason } = await req.json();

    if (!paymentId || !["APPROVE", "REJECT"].includes(action)) {
      return NextResponse.json({ success: false, message: "Invalid action" }, { status: 400 });
    }

    // Find payment and booking
    const payment = await prisma.payment.findUnique({
      where: { id: paymentId },
      include: { booking: true },
    });

    if (!payment) {
      return NextResponse.json({ success: false, message: "Payment not found" }, { status: 404 });
    }

    const doctor = await prisma.doctorProfile.findUnique({
      where: { userId: session.user.id },
      select: { id: true },
    });

    if (!doctor) {
      return NextResponse.json({ success: false, message: "Doctor profile not found" }, { status: 404 });
    }

    // Update payment verification
    const updatedPayment = await prisma.payment.update({
      where: { id: paymentId },
      data: {
        status: action === "APPROVE" ? "VERIFIED" : "REJECTED",
      },
    });

    // Update booking status accordingly
    await prisma.booking.update({
      where: { id: payment.bookingId },
      data: {
        status: action === "APPROVE" ? "CONFIRMED" : "CANCELLED",
        confirmedAt: action === "APPROVE" ? new Date() : null,
      },
    });

    return NextResponse.json({ success: true, payment: updatedPayment }, { status: 200 });
  } catch (error) {
    console.error("❌ Verify Payment Error:", error);
    return NextResponse.json({ success: false, message: "Internal Server Error" }, { status: 500 });
  }
}
