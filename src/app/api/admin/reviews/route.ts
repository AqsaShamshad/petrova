// /api/admin/reviews/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/db";

export async function GET() {
  const reviews = await prisma.review.findMany({
    include: { doctor: { select: { name: true } } },
  });
  return NextResponse.json(reviews);
}
