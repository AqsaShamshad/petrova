import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";
import { sendNotificationToDoctor } from "@/lib/notificationService";
import { getOptionalUserId } from "@/utils/getOptionalUserId";

export async function POST(req: NextRequest) {
  try {
    const currentUserId = await getOptionalUserId(req); 

    const body = await req.json();
    const {
      doctorId,
      availabilityId,
      slotStart,
      type,
      paymentMethod,
      phone,
      patientName,
    } = body;

    // Basic validation
    if (!doctorId || !availabilityId || !slotStart || !type || !phone || !patientName) {
      return NextResponse.json(
        { success: false, message: "Missing required fields" },
        { status: 400 }
      );
    }

    const slotStartDate = new Date(slotStart);
    if (isNaN(slotStartDate.getTime())) {
      return NextResponse.json(
        { success: false, message: "Invalid slotStart date" },
        { status: 400 }
      );
    }

    // 🔹 Parallel fetch doctor + availability
    const [doctor, availability] = await Promise.all([
      prisma.doctorProfile.findUnique({
        where: { id: doctorId },
        select: { id: true, name: true, verificationStatus: true, userId: true },
      }),
      type === "CLINIC"
        ? prisma.availability.findFirst({ where: { id: availabilityId, doctorId } })
        : prisma.onlineAvailability.findFirst({ where: { id: availabilityId, doctorId } }),
    ]);

    if (!doctor) {
      return NextResponse.json({ success: false, message: "Doctor not found" }, { status: 404 });
    }

    // 🔹 Prevent self-booking
  if (currentUserId && doctor.userId === currentUserId) {
  return NextResponse.json(
    { success: false, message: "You cannot book an appointment with yourself" },
    { status: 403 }
  );
}

    if (doctor.verificationStatus !== "VERIFIED") {
      return NextResponse.json(
        { success: false, message: "Doctor is not verified yet" },
        { status: 403 }
      );
    }

    if (!availability) {
      return NextResponse.json(
        { success: false, message: "Availability not found" },
        { status: 404 }
      );
    }

    if (availability.doctorId !== doctorId) {
      return NextResponse.json(
        { success: false, message: "Invalid doctor-availability combination" },
        { status: 400 }
      );
    }

    // 🔹 Transaction: overlap check + booking creation
    const booking = await prisma.$transaction(async (tx) => {
      const overlap = await tx.booking.findFirst({
        where: {
          doctorId,
          slotStart: slotStartDate,
          status: { in: ["PAYMENT_PENDING", "CONFIRMED"] },
        },
      });

      if (overlap) {
        throw new Error("SLOT_TAKEN");
      }

      return tx.booking.create({
        data: {
          doctorId,
          availabilityId,
          patientName,
          phone,
          type,
          slotStart: slotStartDate,
          fee: availability.fee,
          status: "PAYMENT_PENDING",
          // paymentMethod: paymentMethod || "MANUAL",
        },
        include: { doctor: { select: { name: true, category: true } } },
      });
    });

    // 🔹 Fire-and-forget notification (non-blocking)
    sendNotificationToDoctor(
      doctorId,
      "New Appointment Request",
      `${patientName} booked an appointment.`
    ).catch(console.error);

    return NextResponse.json(
      {
        success: true,
        message: "Booking created successfully",
        booking,
      },
      { status: 201 }
    );

  } catch (error: any) {
    console.error("❌ Booking Error:", error);
    if (error.message === "SLOT_TAKEN") {
      return NextResponse.json(
        { success: false, message: "Selected slot not available" },
        { status: 409 }
      );
    }
    return NextResponse.json(
      { success: false, message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
