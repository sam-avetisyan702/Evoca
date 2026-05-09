import { initializeApp } from "firebase/app";
import type { FirebaseApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import type { Analytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getDatabase } from "firebase/database"; // Ավելացրինք սա

interface FirebaseConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
  measurementId: string;
}

const firebaseConfig: FirebaseConfig = {
  apiKey: "AIzaSyAZzI3JABQHgmdes9zHk4HXa2kUyhFI52w",
  authDomain: "evoca-834dd.firebaseapp.com",
  projectId: "evoca-834dd",
  storageBucket: "evoca-834dd.firebasestorage.app",
  messagingSenderId: "177579840912",
  appId: "1:177579840912:web:11ec3f09eab556c6744f15",
  measurementId: "G-TJ5QQ5PME8",
};

const app: FirebaseApp = initializeApp(firebaseConfig);

export const analytics: Analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const rtdb = getDatabase(app); 