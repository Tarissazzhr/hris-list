"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../../../lib/firebase";

export default function TaskDetailPage() {
  const { slug } = useParams();
  const router = useRouter();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTask = async () => {
      try {
        if (!slug) return;

        const q = query(collection(db, "tasks"), where("pageSlug", "==", slug));
        const snapshot = await getDocs(q);

        if (!snapshot.empty) {
          const doc = snapshot.docs[0].data();
          setTask(doc);
        } else {
          console.warn("Task tidak ditemukan untuk slug:", slug);
          setTask(null);
        }
      } catch (err) {
        console.error("Error fetching task:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchTask();
  }, [slug]);

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (!task)
    return (
      <p className="text-center mt-10 text-red-500">
        Task tidak ditemukan. Pastikan task memiliki <b>pageSlug</b> yang sesuai.
      </p>
    );

  return (
    <main className="min-h-screen bg-gray-50 text-gray-800 flex flex-col items-center px-6 py-10">
      <div className="max-w-3xl w-full bg-white p-6 rounded-xl shadow">
        <h1 className="text-3xl font-bold mb-4 text-blue-600">{task.title}</h1>
        <p className="whitespace-pre-line">{task.content}</p>

        <button
          onClick={() => router.push("/tasks")}
          className="mt-6 bg-gray-200 px-4 py-2 rounded-lg hover:bg-gray-300 transition"
        >
          ← Kembali ke Tasks
        </button>
      </div>
    </main>
  );
}
