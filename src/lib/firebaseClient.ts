// src/lib/firebaseClient.ts
import { initializeApp, getApps } from "firebase/app";
import { getMessaging, getToken } from "firebase/messaging";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY!,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN!,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID!,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID!,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID!,
  measurementId: 'G-YY1WVNB1KJ',
  storageBucket:' lapfarm-52955.firebasestorage.app'

}; 

export const initFirebase = () => {
  if (!getApps().length) initializeApp(firebaseConfig);
};

export const getFcmToken = async (vapidKey: string) => {
  try {
    initFirebase();
    const messaging = getMessaging();
    const token = await getToken(messaging, { vapidKey });
    return token;
  } catch (error) {
    console.error("❌ Error getting FCM token:", error);
    return null;
  }
};
