// services/authService.js
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { auth, db } from "../lib/firebase";

// 🔹 Register user baru
export async function registerUser(email, password, role = "user") {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  const user = userCredential.user;

  // Simpan data user ke Firestore
  await setDoc(doc(db, "users", user.uid), {
    email: user.email,
    role: role, // "admin" atau "user"
    createdAt: new Date()
  });

  return user;
}

// 🔹 Login user yang sudah terdaftar
export async function loginUser(email, password) {
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  return userCredential.user;
}

// 🔹 Ambil role user dari Firestore
export async function getUserRole(uid) {
  const docRef = doc(db, "users", uid);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    return docSnap.data().role;
  } else {
    return null;
  }
}
