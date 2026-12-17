import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAXfWhoFekizCrUMpCJ8J6WIbPqYxgLE8Y",
  authDomain: "itu-lms-a1600.firebaseapp.com",
  projectId: "itu-lms-a1600",
  storageBucket: "itu-lms-a1600.firebasestorage.app",
  messagingSenderId: "293955514357",
  appId: "1:293955514357:web:3d0a76c20bb4f7b00c3abc",
  measurementId: "G-QSBRRE2G7J"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);