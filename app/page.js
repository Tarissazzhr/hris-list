"use client";
import { useEffect, useState } from "react";
import { auth, db } from "../lib/firebase";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc, collection, getDocs } from "firebase/firestore";

export default function Home() {
  const [role, setRole] = useState(null);
  const [data, setData] = useState([]);

  // Cek siapa yang login
  useEffect(() => {
    onAuthStateChanged(auth, async (user) => {
      if (user) {
        const docRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setRole(docSnap.data().role);
        }
      }
    });
  }, []);

  // Ambil data
  const fetchData = async () => {
    const querySnapshot = await getDocs(collection(db, "data"));
    const items = querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    setData(items);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">Selamat Datang</h1>

      <div className="flex gap-4 mt-4">
        <a href="/register" className="bg-green-600 text-white px-4 py-2 rounded">Register</a>
        <a href="/login" className="bg-blue-600 text-white px-4 py-2 rounded">Login</a>
      </div>

      <ul className="mt-4">
        {data.map((item) => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
    </main>
  );
}
