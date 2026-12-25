const TOKEN_KEY = "fcm_token";
const ANON_ID_KEY = "anon_id";

export const fcmTokenManager = {
  getLocalToken: () => localStorage.getItem(TOKEN_KEY),
  saveLocalToken: (token: string) => localStorage.setItem(TOKEN_KEY, token),
  clearLocalToken: () => localStorage.removeItem(TOKEN_KEY),

  getOrCreateAnonId: () => {
    let id = localStorage.getItem(ANON_ID_KEY);
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem(ANON_ID_KEY, id);
    }
    return id;
  },

  async sendTokenToBackend({
    userId,
    token,
    role,
  }: { userId?: string; token: string; role?: string }) {
    try {
      const identifier = userId || fcmTokenManager.getOrCreateAnonId();
      const res = await fetch("/api/save-fcm-token", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: identifier, token, role }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        console.error("Failed to sync token:", err);
      }
    } catch (err) {
      console.error("⚠️ Failed to sync token:", err);
    }
  },

  async removeTokenFromBackend(token: string) {
    try {
      const res = await fetch("/api/save-fcm-token", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });
      if (!res.ok) {
        console.error("Failed to delete token on backend");
      } else {
        fcmTokenManager.clearLocalToken();
      }
    } catch (err) {
      console.error("⚠️ Failed to delete token:", err);
    }
  },
};
