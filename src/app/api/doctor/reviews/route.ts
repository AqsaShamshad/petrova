export const dynamic = "force-dynamic";
export const revalidate = 0;

import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import prisma from "@/lib/db";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const doctorProfile = await prisma.doctorProfile.findUnique({
      where: { userId: session.user.id },
    });

    if (!doctorProfile) {
      return NextResponse.json(
        { error: "Doctor profile not found" },
        { status: 404 }
      );
    }

    const reviews = await prisma.review.findMany({
      where: { doctorId: doctorProfile.id },
      orderBy: { submittedAt: "desc" },
      select: {
        id: true,
        story: true,
        submittedAt: true,
        doctorId: true,
      },
      take: 5,
    });

    const formatted = reviews.map((r) => ({
      id: r.id,
      comment: r.story,
      date: new Date(r.submittedAt).toLocaleDateString(),
    }));

    return NextResponse.json(formatted);
  } catch (error) {
    console.error("❌ /api/doctor/reviews error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
