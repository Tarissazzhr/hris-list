// /lib/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDIk5UKNgjA-3rE-4cb4Ogk6_nQG0x3eFo",
  authDomain: "hris-list.firebaseapp.com",
  projectId: "hris-list",
  storageBucket: "hris-list.firebasestorage.app",
  messagingSenderId: "979952684151",
  appId: "1:979952684151:web:1f980fbd914dcb958a0a72",
  measurementId: "G-J6T5X6HNTP"
};

// Inisialisasi Firebase
const app = initializeApp(firebaseConfig);

// Inisialisasi Auth dan Firestore
export const auth = getAuth(app);
export const db = getFirestore(app);

// Export supaya bisa diimpor dari file lain
export { auth, db };
