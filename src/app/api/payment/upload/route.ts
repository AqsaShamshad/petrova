import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import cloudinary from "@/lib/config/cloudinary";
import { sendNotificationToDoctor } from "@/lib/notificationService";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    const bookingId = formData.get("bookingId") as string;
    const image = formData.get("image") as File | null;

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

    let receiptUrl: string | null = null;

    if (image) {
      // Convert File → Buffer
      const bytes = await image.arrayBuffer();
      const buffer = Buffer.from(bytes);

      const uploadResult: any = await new Promise((resolve, reject) => {
        cloudinary.uploader
          .upload_stream({ folder: "payments/receipts" },  (error: Error | null, result: any) => {
              if (error) reject(error);
              else resolve(result);
            })
          .end(buffer);
      });

      receiptUrl = uploadResult.secure_url;
    }

    const payment = await prisma.payment.create({
      data: {
        bookingId,
        amount: booking.fee,
        method: "MANUAL",
        status: "PENDING",
        currency: "PKR",
        receiptUrl,
      },
    });
//  if (booking.doctorId) {
//       await sendNotificationToDoctor(
//         booking.doctorId,
//         "New Cash Booking 🩺",
//         `You have a new booking with payment pending.`,
//       );
//     }
    return NextResponse.json(
      {
        success: true,
        message: "Payment receipt uploaded successfully!",
        payment,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("❌ Payment Upload Error:", error);
    return NextResponse.json(
      { success: false, message: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
