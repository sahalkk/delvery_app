// Import the Firebase functions
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyA5hBxfBBIo77a-7w6Xu0ryQ2boYLGv0-Q", // copy from Firebase project settings
  authDomain: "deliveryadmin-1b153.firebaseapp.com",
  projectId: "689239743248",
  storageBucket: "deliveryadmin-1b153.firebasestorage.app",
  messagingSenderId: "689239743248",
  appId: "1:689239743248:web:1234567890",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
