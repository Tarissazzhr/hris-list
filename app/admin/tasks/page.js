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
    if (!newTask.trim()) return toast.error("Isi nama task dulu!");

    try {
      const auth = getAuth();
      const user = auth.currentUser;
      if (!user) return toast.error("Kamu harus login dulu!");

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

      toast.success("Task berhasil ditambahkan!");
    } catch (err) {
      toast.error("Gagal menambah task!");
      console.error(err);
    }
  };


  // 🔹 Hapus task
  const handleDelete = async (id) => {
    if (!confirm("Yakin mau hapus task ini?")) return;
    try {
      await deleteDoc(doc(db, "tasks", id));
      setTasks(tasks.filter((t) => t.id !== id));
      toast.success("Task berhasil dihapus!");
    } catch (err) {
      toast.error("Gagal menghapus task!");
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
      toast.success("Task berhasil diperbarui!");
    } catch (err) {
      toast.error("Gagal memperbarui task!");
      console.error(err);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 text-gray-800 flex flex-col items-center px-6 py-10">
      <div className="max-w-3xl w-full">
        <h1 className="text-3xl font-bold text-center mb-6 text-blue-600">
          Admin HRIS List — Manage Tasks
        </h1>

        {/* Form Tambah Task */}
        <div className="flex flex-col gap-3 mb-6">
          <input
            type="text"
            placeholder="Nama task baru..."
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            className="border px-4 py-2 rounded-lg"
          />

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={hasLink}
              onChange={(e) => setHasLink(e.target.checked)}
            />
            Tambahkan halaman untuk task ini
          </label>

          {hasLink && (
            <>
              <input
                type="text"
                placeholder="Slug halaman (contoh: ui-design)"
                value={pageSlug}
                onChange={(e) => setPageSlug(e.target.value)}
                className="border px-4 py-2 rounded-lg"
              />
              <textarea
                placeholder="Isi halaman task..."
                value={pageContent}
                onChange={(e) => setPageContent(e.target.value)}
                className="border px-4 py-2 rounded-lg"
              />
            </>
          )}
          <button
            onClick={handleAddTask}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            + Tambah Task
          </button>

        </div>


        {/* List Task */}
        <div className="grid md:grid-cols-2 gap-6">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="p-4 bg-white rounded-xl shadow hover:shadow-lg transition"
            >
              {editingId === task.id ? (
                <div>
                  <input
                    value={editingTitle}
                    onChange={(e) => setEditingTitle(e.target.value)}
                    className="border px-3 py-2 w-full rounded-lg mb-2"
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(task.id)}
                      className="bg-blue-600 text-white px-3 py-1 rounded-lg text-sm"
                    >
                      Simpan
                    </button>
                    <button
                      onClick={() => setEditingId(null)}
                      className="bg-gray-400 text-white px-3 py-1 rounded-lg text-sm"
                    >
                      Batal
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {task.hasLink ? (
                    <Link href={`/admin/tasks/${task.pageSlug}`} className="text-blue-600 underline">
                      {task.title}
                    </Link>
                  ) : (
                    <h3 className="font-semibold text-lg mb-2">{task.title}</h3>
                  )}
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setEditingId(task.id);
                        setEditingTitle(task.title);
                      }}
                      className="bg-yellow-500 text-white px-3 py-1 rounded-lg text-sm"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(task.id)}
                      className="bg-red-600 text-white px-3 py-1 rounded-lg text-sm"
                    >
                      Hapus
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>

        <h1 className="text-3xl font-bold text-center mb-6 text-blue-600">
          Rekap Absen Summary
        </h1>
        <button
          onClick={() => router.push("/rekap")}
          className="mt-6 bg-gray-200 px-4 py-2 rounded-lg hover:bg-gray-300 transition"
        >
          Klik Untuk Generate Rekap Absen
        </button>



        <footer className="mt-20 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Tarisa — Admin Panel
        </footer>
      </div>
    </main>
  );
}
