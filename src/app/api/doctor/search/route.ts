// export const dynamic = "force-dynamic";
// export const revalidate = 0;

import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";
import { VerificationStatus } from "@prisma/client";
import Fuse from "fuse.js";

const DOCTORS_PER_PAGE = 9;

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    const city = searchParams.get("city")?.trim();
    const specialization = searchParams.get("specialization")?.trim();
    const page = Math.max(1, Number(searchParams.get("page") || 1));

    const where: any = {
      verificationStatus: VerificationStatus.VERIFIED,
    };

    if (city) {
      where.location = {
        contains: city,
        mode: "insensitive",
      };
    }

    if (specialization) {
      where.category = {
        contains: specialization,
        mode: "insensitive",
      };
    }

    const [doctors, totalCount] = await Promise.all([
      prisma.doctorProfile.findMany({
        where,
        skip: (page - 1) * DOCTORS_PER_PAGE,
        take: DOCTORS_PER_PAGE,
        include: {
          user: {
            select: { id: true, name: true, avatar: true, email: true },
          },
        },
      }),
      prisma.doctorProfile.count({ where }),
    ]);

    return NextResponse.json({
      doctors,
      totalPages: Math.ceil(totalCount / DOCTORS_PER_PAGE),
      currentPage: page,
      totalCount,
    });
  } catch (error) {
    console.error("Error searching doctors:", error);
    return NextResponse.json(
      { error: "Failed to search doctors" },
      { status: 500 }
    );
  }
}


