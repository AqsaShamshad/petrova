
import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";
import cloudinary from "@/lib/config/cloudinary";
import { sendNotificationToRole } from "@/lib/notificationService";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user?.id) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const userId = session.user.id;

    // ✅ Parse FormData
    const formData = await req.formData();

    // Helper to parse JSON fields (arrays/objects sent as strings)
    const parseJSON = <T>(value: FormDataEntryValue | null): T | null => {
      if (!value || typeof value !== "string") return null;
      try {
        return JSON.parse(value) as T;
      } catch {
        return null;
      }
    };

    // Extract basic fields
    const name = formData.get("name") as string;
    const mobile = formData.get("mobile") as string;
    const email = formData.get("email") as string;
    const location = formData.get("location") as string;
    const experience = formData.get("experience") as string;
    const category = formData.get("category") as string;
    const wantsOnline = formData.get("wantsOnline") as string;

    if (!name || !mobile || !email) {
      return NextResponse.json(
        { success: false, message: "Missing required fields" },
        { status: 400 }
      );
    }

    // Extract JSON fields
    const services = parseJSON<string[]>(formData.get("services")) || [];
    const qualifications =
      parseJSON<{ degree: string; institution: string }[]>(
        formData.get("qualifications")
      ) || [];
    const experiences =
      parseJSON<{ designation: string; workplace: string }[]>(
        formData.get("experiences")
      ) || [];
    const availabilities =
      parseJSON<
        {
          clinicName: any; days: string[]; startTime: string; endTime: string; fee: number; address: string;
        }[]
      >(formData.get("availabilities")) || [];
    const onlineAvailabilities =
      parseJSON<
        { days: string[]; startTime: string; endTime: string; fee: number, clinicName: string }[]
      >(formData.get("onlineAvailabilities")) || [];

    // 📤 Handle file uploads
    const docs = formData.getAll("documents") as File[];

    const uploadPromises = docs.map(async (file) => {
      if (file && file instanceof File) {
        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);

        const uploadRes = await new Promise<{ secure_url: string }>((resolve, reject) => {
          const stream = cloudinary.uploader.upload_stream(
            { folder: "doctor_documents", resource_type: "auto" },
            (error: Error | null, result: any) => {
              if (error) reject(error);
              else resolve(result);
            }
          );
          stream.end(buffer);
        });

        return { url: uploadRes.secure_url };
      }
      return null;
    });

    // Wait for all uploads to complete
    const uploadedDocs = (await Promise.all(uploadPromises)).filter(Boolean) as { url: string }[];


    // 🏥 Create doctor profile
    const doctorProfile = await prisma.doctorProfile.create({
      data: {
        userId,
        name,
        mobile,
        email,
        location,
        yearsExperience: Number(experience),
        services,
        category,
        verificationStatus: "PENDING",

        qualifications: {
          create: qualifications.map((q) => ({
            degree: q.degree,
            institution: q.institution,
          })),
        },

        experiences: {
          create: experiences.map((exp) => ({
            designation: exp.designation,
            workplace: exp.workplace,
          })),
        },

        documents: {
          create: uploadedDocs,
        },

        availabilities: {
          create: availabilities.map((s) => ({
            days: s.days,
            startTime: s.startTime,
            endTime: s.endTime,
            fee: s.fee,
            address: s.address,
            clinicName: s.clinicName
          })),
        },

        onlineAvailabilities: {
          create:
            wantsOnline === "yes"
              ? onlineAvailabilities.map((s) => ({
                days: s.days,
                startTime: s.startTime,
                endTime: s.endTime,
                fee: s.fee,
              }))
              : [],
        },
      },
    });

    // Update user role
    await prisma.user.update({
      where: { id: userId },
      data: { role: "DOCTOR" },
    });
    await sendNotificationToRole(
      "ADMIN",
      "Doctor Board In",
      `A doctor just onboard.`
    );
    return NextResponse.json(
      { success: true, doctorProfileId: doctorProfile.id },
      { status: 201 }
    );
  } catch (error) {
    console.error("Doctor onboarding error:", error);
    return NextResponse.json(
      { success: false, message: "Something went wrong" },
      { status: 500 }
    );
  }
}




// ✅ GET: List all verified doctors
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);

    // Read page & limit from query params (defaults: page=1, limit=10)
    const page = parseInt(searchParams.get("page") || "1", 10);
    const limit = parseInt(searchParams.get("limit") || "10", 10);

    const skip = (page - 1) * limit;

    // Fetch doctors with pagination
    const doctors = await prisma.doctorProfile.findMany({
      where: { verificationStatus: "VERIFIED" },
      select: {
        id: true,
        location: true,
        // experiences: true,
        yearsExperience:true,
        user: {
          select: {
            id: true,
            name: true,
            avatar : true
          },
        },
      },
      orderBy: { createdAt: "desc" },
      skip,
      take: limit,
    });

    // Count total doctors for pagination info
    const totalDoctors = await prisma.doctorProfile.count({
      where: { verificationStatus: "VERIFIED" },
    });

    return NextResponse.json(
      {
        success: true,
        doctors,
        pagination: {
          page,
          limit,
          total: totalDoctors,
          totalPages: Math.ceil(totalDoctors / limit),
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching verified doctors:", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch doctors" },
      { status: 500 }
    );
  }
}

