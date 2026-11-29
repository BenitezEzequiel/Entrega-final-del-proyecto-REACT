import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSy...",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "proyectofinalreact-9fcaf.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "proyectofinalreact-9fcaf",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "proyectofinalreact-9fcaf.appspot.com",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "123456789",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:123456789:web:abc123",
};

export const isFirebaseConfigured =
  Boolean(firebaseConfig.apiKey && firebaseConfig.appId) &&
  !firebaseConfig.apiKey.includes("...") &&
  !firebaseConfig.appId.includes("abc123");
export const firebaseApp = isFirebaseConfigured ? initializeApp(firebaseConfig) : null;
export const auth = firebaseApp ? getAuth(firebaseApp) : null;
export const db = firebaseApp ? getFirestore(firebaseApp) : null;

export function requireFirebase() {
  if (!isFirebaseConfigured) {
    throw new Error("Configurá VITE_FIREBASE_API_KEY y VITE_FIREBASE_APP_ID para conectar HardStore con Firebase.");
  }
}
