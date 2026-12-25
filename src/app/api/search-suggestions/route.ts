// /api/search-suggestions/route.ts
import prisma from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const query = req.nextUrl.searchParams.get("query");

  if (!query) {
    return NextResponse.json([], { status: 200 });
  }

  const suggestions = await prisma.post.findMany({
    where: {
      title: {
        contains: query,
        mode: "insensitive",
      },
    },
    select: {
      id: true,
      title: true,
    },
    take: 5, // limit results for dropdown
  });

  return NextResponse.json(suggestions);
}
