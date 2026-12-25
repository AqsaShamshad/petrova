// src/app/api/save-fcm-token/route.ts  (Next.js route handler style)
import { NextResponse } from "next/server";
import prisma from "@/lib/db";

export async function POST(req: Request) {
  try {
    const { id, token, role } = await req.json();

    if (!id || !token || !role) {
      return NextResponse.json({ error: "Missing id, token, or role" }, { status: 400 });
    }

    await prisma.fcmToken.upsert({
      where: { token },
      update: { userId: id, role },
      create: { token, userId: id, role },
    });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("Error saving FCM token:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { token } = await req.json();
    if (!token) return NextResponse.json({ error: "Missing token" }, { status: 400 });

    await prisma.fcmToken.deleteMany({ where: { token } });
    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("Error deleting FCM token:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
