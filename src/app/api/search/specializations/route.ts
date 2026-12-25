export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";

export async function GET(req: NextRequest) {
  try {
    const url = new URL(req.url);
    const query = url.searchParams.get("q") || "";

    if (!query) {
      const doctors = await prisma.doctorProfile.findMany({
        where: { verificationStatus: "VERIFIED" },
        take: 10,
        orderBy: { createdAt: "desc" },
        include: {
          user: { select: { id: true, username: true, avatar: true } },
        },
      });

      return NextResponse.json(doctors, { status: 200 });
    }

    const doctors = await prisma.doctorProfile.findMany({
      where: {
        verificationStatus: "VERIFIED",
      },
      include: {
        user: { select: { id: true, username: true, avatar: true } },
      },
      take: 20,
    });

    return NextResponse.json(doctors, { status: 200 });
  } catch (error: any) {
    console.error("Doctor search error:", error);
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
