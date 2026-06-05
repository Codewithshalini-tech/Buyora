import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// Analytics sirf browser mein chalta hai, isliye iska check lagana padega
import { getAnalytics, isSupported } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyBiZFqtqg81YdZUqFPUoAnjYB6QfkkqkfQ",
  authDomain: "buyora-123.firebaseapp.com",
  projectId: "buyora-123",
  storageBucket: "buyora-123.firebasestorage.app",
  messagingSenderId: "682700192683",
  appId: "1:682700192683:web:b282aac1adca6e2fc830ee",
  measurementId: "G-M843DPVPCL"
};

// Initialize Firebase (Next.js SSR safe way)
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

// Export services
export const auth = getAuth(app);
export const db = getFirestore(app);

// Analytics (Optional: sirf tab chalega jab browser ho)
export const analytics = typeof window !== "undefined" ? isSupported().then(yes => yes ? getAnalytics(app) : null) : null;

export default app;