// /api/admin/payments/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/db";
export const dynamic = "force-dynamic";

export async function GET() {
  const payments = await prisma.booking.findMany({
    where: {
      paymentMethod: "MANUAL",
      status: "PAYMENT_PENDING",
    },
    include: {
      doctor: { select: { name: true } },
    },
  });
  return NextResponse.json(payments);
}
