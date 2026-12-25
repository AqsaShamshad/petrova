import { NextResponse } from "next/server";
import prisma from "@/lib/db";
export const dynamic = "force-dynamic";

export async function GET() {
  const doctors = await prisma.doctorProfile.findMany({
    include: { 
      user: true,
      documents: true
    },
    orderBy: { createdAt: "desc" },
  });

  // 🧩 Safe JSON serialization
  const safeDoctors = JSON.parse(
    JSON.stringify(doctors, (_, value) =>
      typeof value === "bigint" ? value.toString() : value
    )
  );

  return new NextResponse(JSON.stringify(safeDoctors), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
