// app/api/forgot-password/route.ts
import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";
import crypto from "crypto";
import { sendEmail } from "@/lib/email";

export async function POST(req: NextRequest) {
  try {
    const { email , locale} = await req.json();

    const user = await prisma.user.findUnique({ where: { email } });

 
    const resetToken = crypto.randomBytes(32).toString("hex");
    const resetTokenExpiry = new Date(Date.now() + 3600000); 
    
    await prisma.user.update({
      where: { email },
      data: {
        forgotPasswordToken: resetToken,
        forgotPasswordTokenExpiry: resetTokenExpiry
      }
    });

    const resetUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/reset-password?token=${resetToken}&locale=${locale}`;
    
    await sendEmail({
      to: email,
      subject: "Password Reset Request",
      html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9fafb; color: #333;">
        <h2 style="color: #111827;">Reset Your Password</h2>
        <p>Hello,</p>
        <p>We received a request to reset your password. Click the button below to reset it:</p>
        <a href="${resetUrl}" 
          style="display: inline-block; padding: 12px 20px; margin: 20px 0; background-color: #10b981; color: #fff; text-decoration: none; border-radius: 6px;">
          Reset Password
        </a>
        <p>If you didn't request this, you can safely ignore this email. Your password won't change unless you click the link above and set a new one.</p>
        <hr style="margin: 30px 0;">
        <p style="font-size: 12px; color: #6b7280;">
          This link will expire in 1 hour.<br>
          If you have any issues, contact us
        </p>
      </div>
    `
        });

    return NextResponse.json(
      { success: true, message: "Reset link sent to email" },
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}