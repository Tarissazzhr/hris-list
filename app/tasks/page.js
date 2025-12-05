"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../lib/firebase";

export default function TasksPage() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "tasks"));
        const data = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setTasks(data);
      } catch (error) {
        console.error("Error fetching tasks:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  if (loading) return <p className="text-center mt-10">Loading...</p>;

  return (
    <main className="min-h-screen bg-gray-50 text-gray-800 flex flex-col items-center px-6 py-10">
      <div className="max-w-3xl w-full">
        <h1 className="text-3xl font-bold text-center mb-6 text-blue-600">
          Daftar Tugas
        </h1>

        {tasks.length === 0 ? (
          <p className="text-center text-gray-500">Belum ada task tersedia.</p>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {tasks.map((task) => (
              <div
                key={task.id}
                className="p-4 bg-white rounded-xl shadow hover:shadow-lg transition"
              >
                {task.hasLink ? (
                  <Link
                    href={`/tasks/${task.pageSlug}`}
                    className="text-blue-600 font-semibold underline"
                  >
                    {task.title}
                  </Link>
                ) : (
                  <h3 className="font-semibold text-lg">{task.title}</h3>
                )}
                <p className="text-gray-600 mt-2 text-sm">
                  Dibuat oleh admin pada{" "}
                  {task.createdAt
                    ? new Date(task.createdAt.seconds * 1000).toLocaleString()
                    : "tanggal tidak diketahui"}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
