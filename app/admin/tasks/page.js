"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  updateDoc,
  doc,
} from "firebase/firestore";
import { db } from "../../../lib/firebase";
import toast from "react-hot-toast";
import { getAuth } from "firebase/auth";
import { useRouter } from "next/navigation";

export default function AdminPage() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [hasLink, setHasLink] = useState(false);
  const [pageSlug, setPageSlug] = useState("");
  const [pageContent, setPageContent] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingTitle, setEditingTitle] = useState("");
  const router = useRouter();

  const handleLogout = async () => {
    const auth = getAuth();
    await auth.signOut();
    router.push("/login");
  }


  // 🔹 Ambil data dari Firestore
  useEffect(() => {
    const fetchTasks = async () => {
      const querySnapshot = await getDocs(collection(db, "tasks"));
      const data = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setTasks(data);
    };
    fetchTasks();
  }, []);

  // 🔹 Tambah task baru
  const handleAddTask = async () => {
    if (!newTask.trim()) return toast.error("Please enter a task name!");

    try {
      const auth = getAuth();
      const user = auth.currentUser;
      if (!user) return toast.error("You must be logged in!");

      const docRef = await addDoc(collection(db, "tasks"), {
        title: newTask,
        createdAt: new Date(),
        userId: user.uid,
        hasLink,
        pageSlug: hasLink ? pageSlug : "",
        content: hasLink ? pageContent : "",
      });

      setTasks([
        ...tasks,
        { id: docRef.id, title: newTask, hasLink, pageSlug, content: pageContent },
      ]);
      setNewTask("");
      setHasLink(false);
      setPageSlug("");
      setPageContent("");

      toast.success("Task successfully added!");
    } catch (err) {
      toast.error("Failed to add task!");
      console.error(err);
    }
  };


  // 🔹 Hapus task
  const handleDelete = async (id) => {
    if (!confirm("You want to delete this task?")) return;
    try {
      await deleteDoc(doc(db, "tasks", id));
      setTasks(tasks.filter((t) => t.id !== id));
      toast.success("Task successfully deleted!");
    } catch (err) {
      toast.error("Failed to delete task!");
      console.error(err);
    }
  };

  // 🔹 Edit task
  const handleEdit = async (id) => {
    try {
      const ref = doc(db, "tasks", id);
      await updateDoc(ref, { title: editingTitle });
      setTasks(
        tasks.map((t) => (t.id === id ? { ...t, title: editingTitle } : t))
      );
      setEditingId(null);
      toast.success("Task successfully updated!");
    } catch (err) {
      toast.error("Failed to update task!");
      console.error(err);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 text-gray-800 flex flex-col items-center px-6 py-12">
      <div className="max-w-4xl w-full">
        {/* Header */}
        <div className="w-full flex justify-end mb-4">
          <button
            onClick={handleLogout}
            className="bg-red-600 text-white px-4 py-2 rounded-xl hover:bg-red-700 transition shadow-md"
          >
            Logout
          </button>
        </div>

        <div className="text-center mb-8">
          <h1 className="text-4xl font-extrabold text-blue-600 mb-2">HRIS List Tasks</h1>
          <h5 className="text-lg text-blue-500">Notepad Web HRIS!</h5>
        </div>

        {/* Form Add Task */}
        <div className="bg-white p-6 rounded-2xl shadow-md mb-8">
          <div className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="New task name..."
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              className="border border-gray-300 px-4 py-3 rounded-xl focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
            />

            <label className="flex items-center gap-3 text-gray-700">
              <input
                type="checkbox"
                checked={hasLink}
                onChange={(e) => setHasLink(e.target.checked)}
                className="w-5 h-5 accent-blue-600"
              />
              Add Detail for this Task
            </label>

            {hasLink && (
              <>
                <input
                  type="text"
                  placeholder="Page slug (e.g., ui-design)"
                  value={pageSlug}
                  onChange={(e) => setPageSlug(e.target.value)}
                  className="border border-gray-300 px-4 py-3 rounded-xl focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
                />
                <textarea
                  placeholder="Task page content..."
                  value={pageContent}
                  onChange={(e) => setPageContent(e.target.value)}
                  className="border border-gray-300 px-4 py-3 rounded-xl focus:ring-2 focus:ring-blue-400 focus:outline-none transition h-28 resize-none"
                />
              </>
            )}

            <button
              onClick={handleAddTask}
              className="bg-blue-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-700 transition shadow-md"
            >
              + Add Task
            </button>
          </div>
        </div>

        {/* List Task */}
        <div className="grid md:grid-cols-2 gap-6">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="p-5 bg-white rounded-2xl shadow hover:shadow-lg transition relative"
            >
              {editingId === task.id ? (
                <div className="flex flex-col gap-3">
                  <input
                    value={editingTitle}
                    onChange={(e) => setEditingTitle(e.target.value)}
                    className="border border-gray-300 px-3 py-2 w-full rounded-xl focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
                  />
                  <div className="flex gap-2 justify-end">
                    <button
                      onClick={() => handleEdit(task.id)}
                      className="bg-blue-600 text-white px-4 py-1 rounded-xl text-sm hover:bg-blue-700 transition"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditingId(null)}
                      className="bg-gray-400 text-white px-4 py-1 rounded-xl text-sm hover:bg-gray-500 transition"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {task.hasLink ? (
                    <Link
                      href={`/admin/tasks/${task.pageSlug}`}
                      className="text-blue-600 underline font-medium text-lg mb-3 block"
                    >
                      {task.title}
                    </Link>
                  ) : (
                    <h3 className="font-semibold text-lg mb-3">{task.title}</h3>
                  )}
                  <div className="flex gap-2 justify-end">
                    <button
                      onClick={() => {
                        setEditingId(task.id);
                        setEditingTitle(task.title);
                      }}
                      className="bg-yellow-500 text-white px-3 py-1 rounded-xl text-sm hover:bg-yellow-600 transition"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(task.id)}
                      className="bg-red-600 text-white px-3 py-1 rounded-xl text-sm hover:bg-red-700 transition"
                    >
                      Delete
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>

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
