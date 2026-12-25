// src/lib/notificationService.ts
import { messaging } from "./firebaseAdmin";
import prisma from "@/lib/db";

export async function sendNotificationToRole(role: string, title: string, body: string, data?: Record<string,string>) {
  const tokens = await prisma.fcmToken.findMany({ where: { role } });
  if (!tokens.length) {
    console.log(`No tokens for role ${role}`);
    return { sent: 0 };
  }

  const messages = tokens.map(t => ({
    notification: { title, body },
    token: t.token,
    webpush: {
      notification: { icon: "/icons/icon-192x192.png" },
      fcmOptions: { link: data?.link || "https://lapfarm.com" },
    },
    data,
  }));

const result = await messaging.sendEach(messages);
  console.log(`✅ sendNotificationToRole(${role}) results:`, result);
  return { sent: tokens.length, result };
}

export async function sendNotificationToDoctor(doctorId: string, title: string, body: string, data?: Record<string,string>) {
  const tokens = await prisma.fcmToken.findMany({ where: { userId: doctorId } });
  if (!tokens.length) {
    console.log(`No tokens for doctor ${doctorId}`);
    return { sent: 0 };
  }

  const messages = tokens.map(t => ({
    notification: { title, body },
    token: t.token,
    webpush: {
      notification: { icon: "/icons/icon-192x192.png" },
      fcmOptions: { link: data?.link || `https://lapfarm.com/doctor/${doctorId}/appointments` },
    },
    data,
  }));

const result = await messaging.sendEach(messages);
  console.log(`✅ sendNotificationToDoctor(${doctorId}) results:`, result);
  return { sent: tokens.length, result };
}
