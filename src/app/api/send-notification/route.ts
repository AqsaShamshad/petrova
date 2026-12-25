import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { messaging } from "@/lib/firebaseAdmin";

export async function POST(req: Request) {
  try {
    const { title, body, role, userId } = await req.json();

    if (!title || !body || !role) {
      return NextResponse.json(
        { error: "Missing title, body, or role" },
        { status: 400 }
      );
    }

    const whereCondition: any = { role };

    if (role === "DOCTOR") {
      if (!userId) {
        return NextResponse.json(
          { error: "Missing userId for doctor notification" },
          { status: 400 }
        );
      }

      whereCondition.userId = userId;
    }

    const tokens = await prisma.fcmToken.findMany({
      where: whereCondition,
      select: { token: true },
    });

    if (!tokens.length) {
      return NextResponse.json(
        { error: "No FCM tokens found" },
        { status: 404 }
      );
    }

    const tokensList = tokens.map((t) => t.token);

    const response = await messaging.sendEachForMulticast({
      tokens: tokensList,
      notification: {
        title,
        body,
      },
      webpush: {
        notification: {
          icon: "/icons/icon-192x192.png",
        },
      },
    });

    return NextResponse.json({
      success: true,
      sent: response.successCount,
      failed: response.failureCount,
    });
  } catch (err: any) {
    console.error("❌ Error in /api/send-notification:", err);
    return NextResponse.json(
      { success: false, error: err?.message },
      { status: 500 }
    );
  }
}
