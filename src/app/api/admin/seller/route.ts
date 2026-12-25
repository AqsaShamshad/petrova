// app/api/admin/sellers/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import  prisma  from "@/lib/db";
import { authOptions } from "../../auth/[...nextauth]/route";

// GET - Fetch all sellers (pending/approved/rejected)
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user || session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const searchParams = request.nextUrl.searchParams;
    const status = searchParams.get("status");

    const where: any = {
      role: "SELLER",
    };

    if (status) {
      where.sellerStatus = status;
    }

    const sellers = await prisma.user.findMany({
      where,
      select: {
        id: true,
        name: true,
        email: true,
        sellerStatus: true,
        createdAt: true,
        _count: {
          select: {
            products: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(sellers);
  } catch (error) {
    console.error("Error fetching sellers:", error);
    return NextResponse.json(
      { error: "Failed to fetch sellers" },
      { status: 500 }
    );
  }
}