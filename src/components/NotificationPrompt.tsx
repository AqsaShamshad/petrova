"use client";

import { useEffect, useState } from "react";
import { getFcmToken } from "@/lib/firebaseClient";
import { fcmTokenManager } from "@/lib/fcmTokenManager";
import { useSession } from "next-auth/react";

const VAPID_KEY = process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY!;

export default function NotificationPrompt() {
  const [visible, setVisible] = useState(false);
  const { data: session } = useSession();

  // --------------------------------------------------
  // 🔕 SILENT TOKEN REGISTRATION (permission already granted)
  // --------------------------------------------------
  useEffect(() => {
    if (Notification.permission !== "granted") return;

    const syncTokenSilently = async () => {
      const token = await getFcmToken(VAPID_KEY);
      if (!token) return;

      // avoid duplicate sends
      const existing = fcmTokenManager.getLocalToken?.();
      if (existing === token) return;

      fcmTokenManager.saveLocalToken(token);

      await fcmTokenManager.sendTokenToBackend({
        userId: session?.user?.id,
        role: session?.user?.role || "ANONYMOUS",
        token,
      });

    };

    syncTokenSilently();
  }, [session]);

  // --------------------------------------------------
  // 🔔 SHOW PROMPT ONLY IF PERMISSION NOT DECIDED
  // --------------------------------------------------
  useEffect(() => {
    if (Notification.permission !== "default") return;

    const timer = setTimeout(() => {
      setVisible(true);
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  // --------------------------------------------------
  // 🔔 USER-TRIGGERED PERMISSION FLOW
  // --------------------------------------------------
  const handleEnable = async () => {
    const permission = await Notification.requestPermission();

    if (permission !== "granted") {
      console.warn("❌ Notifications permission denied by user");
      return;
    }

    setVisible(false);

    const token = await getFcmToken(VAPID_KEY);
    if (!token) return;

    fcmTokenManager.saveLocalToken(token);

    await fcmTokenManager.sendTokenToBackend({
      userId: session?.user?.id,
      role: session?.user?.role || "ANONYMOUS",
      token,
    });

  };


  if (!visible) return null;

  return (
    <div className="fixed bottom-6 right-6 bg-white shadow-xl border rounded-2xl p-5 w-80 z-50 animate-fadeIn">
      <p className="text-gray-800 font-medium text-sm">
        🔔 Enable notifications to get updates and offers from LapFarm.
      </p>
      <div className="flex justify-end gap-3 mt-4">
        <button
          onClick={() => setVisible(false)}
          className="px-3 py-1.5 text-sm rounded-lg bg-gray-200 hover:bg-gray-300"
        >
          Not now
        </button>
        <button
          onClick={handleEnable}
          className="px-3 py-1.5 text-sm rounded-lg bg-blue-600 text-white hover:bg-blue-700"
        >
          Enable
        </button>
      </div>
    </div>
  );
}
