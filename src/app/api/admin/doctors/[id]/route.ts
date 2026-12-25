// /app/api/admin/doctors/[id]/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/db";
export const dynamic = "force-dynamic";

interface RouteContext {
  params: { id: string };
}

export async function PATCH(
  req: Request,
  { params }: RouteContext
) {
  const { id } = params;
  const { status }: { status: "VERIFIED" | "REJECTED" } = await req.json();

  const doctor = await prisma.doctorProfile.update({
    where: { id },
    data: { verificationStatus: status },
  });

  return NextResponse.json(doctor);
}
