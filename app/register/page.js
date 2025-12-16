"use client";

import { useState } from "react";
import Link from "next/link";
import { auth, db } from "../../lib/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import toast from "react-hot-toast";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");
  const [adminPasskey, setAdminPasskey] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      // ✅ Kalau role admin, cek passkey dulu
      if (role === "admin") {
        const correctPasskey = process.env.NEXT_PUBLIC_ADMIN_PASSKEY;

        console.log("Passkey from input:", adminPasskey);
        console.log("Passkey from env:", correctPasskey);

        if (adminPasskey !== correctPasskey) {
          toast.error("Admin passkey is incorrect!");
          return; // stop the registration process
        }
      }

      // ✅ Create Firebase Authentication account
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      const user = userCredential.user;

      // ✅ Simpan data user ke Firestore
      await setDoc(doc(db, "users", user.uid), {
        email,
        role,
      });

      toast.success("Register Success!");
      setEmail("");
      setPassword("");
      setRole("user");
      setAdminPasskey("");
    } catch (error) {
      if (error.code === "auth/email-already-in-use") {
        toast.error("Email has been taken!");
      } else {
        toast.error("An error occurred: " + error.message);
      }
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <form onSubmit={handleRegister} className="flex flex-col gap-3 w-80 bg-white p-6 rounded-xl shadow-md">
        <h1 className="text-2xl font-semibold text-center mb-4 text-gray-700">
          Register Account
        </h1>

        {/* Input Email */}
        <input
          type="email"
          placeholder="Email"
          className="border p-2 rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        {/* Input Password */}
        <input
          type="password"
          placeholder="Password"
          className="border p-2 rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {/* Dropdown Role */}
        <select
          className="border p-2 rounded"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="user">Regular User</option>
          <option value="admin">Admin</option>
        </select>

        {/* Input Passkey (muncul hanya jika role=admin) */}
        {role === "admin" && (
          <input
            type="text"
            placeholder="Enter Admin Passkey"
            className="border p-2 rounded"
            value={adminPasskey}
            onChange={(e) => setAdminPasskey(e.target.value)}
          />
        )}

        {/* Tombol Register */}
        <button
          type="submit"
          className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Register
        </button>

        {/* 🔹 Tambahkan tombol menuju halaman login */}
        <p className="text-sm text-center mt-3 text-gray-600">
          Already have an account?{" "}
          <Link href="/login" className="text-blue-600 hover:underline">
            Login here
          </Link>
        </p>
      </form>
    </div>
  );
}
