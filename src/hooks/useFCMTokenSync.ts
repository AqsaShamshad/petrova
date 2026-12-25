// src/hooks/useFCMTokenSync.ts
"use client";

import { useEffect } from "react";
import { fcmTokenManager } from "@/lib/fcmTokenManager";

/**
 * Automatically sends saved FCM token to backend
 * once the user logs in or userId changes.
 */
export const useFCMTokenSync = (userId?: string , role?: string) => {
  useEffect(() => {
    if (!userId) return;

    const token = fcmTokenManager.getLocalToken();
    if (token) {
      fcmTokenManager.sendTokenToBackend({ userId, token , role });
    }
  }, [userId]);
};
 