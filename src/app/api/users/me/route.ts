import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { Prisma } from "@prisma/client";
import { deleteFileFromCloudinary } from "@/utils/deleteFileFromCloudinary";
import { uploadImageToCloudinary } from "@/utils/uploadImageToCloudinary";
import { getPublicIdCloudinary } from "@/utils/getPublicIdCloudinary";

// @desc Get the current user
// @route GET /api/users/me
// @access protected
export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, message: "You are not authorized" },
        { status: 401 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: {
        id: true,
        name: true,
        username: true,
        avatar: true,
        bio: true,
        createdAt: true,
        site: true,
        followerIDs: true,
        followingIDs: true,
        followingTags: true,
        follower: true,
        following: true,
        updatedAt: true,
        posts: true,
        email: true,
        role: true,
      },
    });

    if (!user) {
      return NextResponse.json(
        { success: false, message: "User not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(user, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// @desc Update current user profile
// @route PUT /api/users/me
// @access protected
export async function PUT(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, message: "You are not authorized" },
        { status: 401 }
      );
    }

    const { name, username, email, bio, site, file } = await req.json();

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
    });

    if (!user) {
      return NextResponse.json(
        { success: false, message: "User not found" },
        { status: 404 }
      );
    }

    const updatedData: Prisma.UserUpdateInput = {};

    if (name && name !== user.name) updatedData.name = name;
    if (username && username !== user.username) updatedData.username = username;
    if (bio && bio !== user.bio) updatedData.bio = bio;
    if (site && site !== user.site) updatedData.site = site;
    if (email && email !== user.email) updatedData.email = email;

    if (file) {
      const uploadedImage = await uploadImageToCloudinary(file, "blog/profiles");

      if (user.avatar && !user.avatar.includes("default/profile.jpg")) {
        const publicId = getPublicIdCloudinary(user.avatar);
        if (publicId) await deleteFileFromCloudinary(publicId, "profiles");
      }

      updatedData.avatar = uploadedImage.secure_url;
    }

    if (Object.keys(updatedData).length > 0) {
      await prisma.user.update({
        where: { id: user.id },
        data: updatedData,
      });
    }

    return NextResponse.json(
      { success: true, message: "Your profile has been updated" },
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
