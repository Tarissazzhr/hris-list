"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../lib/firebase";
import { useRouter } from "next/navigation";

export default function TasksPage() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const handleLogout = () => {
  // hapus session atau token
  router.push("/login"); // redirect ke halaman login
  };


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
      <div className="w-full flex justify-end mb-4">
        <button
          onClick={handleLogout}
          className="bg-red-600 text-white px-4 py-2 rounded-xl hover:bg-red-700 transition shadow-md"
        >
          Logout
        </button>
      </div>

      <div className="max-w-3xl w-full">
        <h1 className="text-3xl font-extrabold text-center mb-6 text-blue-600">
          List Tasks
        </h1>

        {tasks.length === 0 ? (
          <p className="text-center text-gray-500">No tasks available.</p>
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
                  Created by admin on{" "}
                  {task.createdAt
                    ? new Date(task.createdAt.seconds * 1000).toLocaleString()
                    : "unknown date"}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Rekap Absen */}
        <div className="text-center mt-12">
          <h3 className="text-3xl font-extrabold text-blue-600 mb-6">Recap Attendance</h3>
          <button
            onClick={() => router.push("/rekap")}
            className="bg-gray-200 px-6 py-3 rounded-xl hover:bg-gray-300 transition font-medium shadow-md"
          >
            Click to Generate Recap Attendance
          </button>
        </div>


        <footer className="mt-20 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} HRIS Intern — Admin HRIS List Web
        </footer>

      </div>
    </main>
  );
}
