// lib/email.ts
import nodemailer from "nodemailer";

export async function sendEmail({ to, subject, html }: { 
  to: string; 
  subject: string; 
  html: string 
}) {
  // Create reusable transporter object using SMTP transport
  const transporter = nodemailer.createTransport({
    service: "Gmail", // or your email service
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD,
    },
  });

  // Send mail with defined transport object
  await transporter.sendMail({
    from: `"Your App" <${process.env.EMAIL_FROM}>`,
    to,
    subject,
    html,
  });
}