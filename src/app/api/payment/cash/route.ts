import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { sendNotificationToDoctor } from "@/lib/notificationService"; // reuse your existing service

export async function POST(req: Request) {
  try {
    const { bookingId } = await req.json();

    if (!bookingId) {
      return NextResponse.json(
        { success: false, message: "Booking ID is required!" },
        { status: 400 }
      );
    }

    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      select: { id: true, fee: true, doctorId: true},
    });

    if (!booking) {
      return NextResponse.json(
        { success: false, message: "Booking not found!" },
        { status: 404 }
      );
    }

    // Update booking with CASH payment
    await prisma.booking.update({
      where: { id: bookingId },
      data: {
        paymentMethod: "CASH",
        status: "PAYMENT_PENDING",
      },
    });

    const payment = await prisma.payment.create({
      data: {
        bookingId,
        amount: booking.fee,
        method: "CASH",
        status: "PENDING",
      },
    });

    // ---------------- SEND NOTIFICATION TO DOCTOR ----------------
    // if (booking.doctorId) {
    //   await sendNotificationToDoctor(
    //     booking.doctorId,
    //     "New Cash Booking 🩺",
    //     `You have a new booking with payment pending.`,
    //   );
    // }

    return NextResponse.json(
      {
        success: true,
        message: "Cash payment record created successfully.",
        payment,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("❌ Cash Payment Error:", error);
    return NextResponse.json(
      { success: false, message: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
