"use client";

import { useState } from "react";
import Link from "next/link"; // 🔹 Import Link biar bisa pindah ke halaman login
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

        console.log("Passkey dari input:", adminPasskey);
        console.log("Passkey dari env:", correctPasskey);

        if (adminPasskey !== correctPasskey) {
          toast.error("Passkey admin salah!");
          return; // hentikan proses register
        }
      }

      // ✅ Buat akun Firebase Authentication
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

      toast.success("Registrasi berhasil!");
      setEmail("");
      setPassword("");
      setRole("user");
      setAdminPasskey("");
    } catch (error) {
      if (error.code === "auth/email-already-in-use") {
        toast.error("Email sudah dipakai!");
      } else {
        toast.error("Terjadi kesalahan: " + error.message);
      }
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <form onSubmit={handleRegister} className="flex flex-col gap-3 w-80 bg-white p-6 rounded-xl shadow-md">
        <h1 className="text-2xl font-semibold text-center mb-4 text-gray-700">
          Register Akun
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
          <option value="user">User Biasa</option>
          <option value="admin">Admin</option>
        </select>

        {/* Input Passkey (muncul hanya jika role=admin) */}
        {role === "admin" && (
          <input
            type="text"
            placeholder="Masukkan Admin Passkey"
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
          Sudah punya akun?{" "}
          <Link href="/login" className="text-blue-600 hover:underline">
            Login di sini
          </Link>
        </p>
      </form>
    </div>
  );
}
