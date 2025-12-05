"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { collection, getDocs, query, where, doc, updateDoc } from "firebase/firestore";
import { db } from "../../../../lib/firebase";
import { ArrowLeft } from "lucide-react"; // ikon panah kiri

export default function TaskDetailPage() {
  const { slug } = useParams();
  const router = useRouter();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editedContent, setEditedContent] = useState("");

  // 🔹 Ambil data task berdasarkan slug
  useEffect(() => {
    const fetchTask = async () => {
      try {
        const q = query(collection(db, "tasks"), where("pageSlug", "==", slug));
        const snapshot = await getDocs(q);
        if (!snapshot.empty) {
          const data = snapshot.docs[0].data();
          setTask({ id: snapshot.docs[0].id, ...data });
          setEditedContent(data.content || "");
        } else {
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

  const handleSave = async () => {
    if (!task) return;
    try {
      const ref = doc(db, "tasks", task.id);
      await updateDoc(ref, { content: editedContent });
      setTask({ ...task, content: editedContent });
      setIsEditing(false);
      alert("Task berhasil diperbarui!");
    } catch (err) {
      console.error("Gagal menyimpan perubahan:", err);
      alert("Gagal menyimpan perubahan!");
    }
  };

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (!task)
    return <p className="text-center mt-10 text-red-500">Task tidak ditemukan</p>;

  return (
    <main className="min-h-screen bg-gray-50 text-gray-800 flex flex-col items-center px-6 py-10 relative">
      {/* 🔹 Tombol Back melayang di kiri atas */}
      <button
        onClick={() => router.push("/admin/tasks")}
        className="fixed top-5 left-5 flex items-center gap-2 bg-white border border-gray-200 shadow-md rounded-full px-3 py-2 hover:bg-gray-100 transition-all"
      >
        <ArrowLeft className="w-5 h-5 text-blue-600" />
        <span className="text-blue-600 font-medium hidden sm:inline">Kembali</span>
      </button>

      <div className="max-w-3xl w-full bg-white p-6 rounded-xl shadow mt-12">
        <h1 className="text-3xl font-bold mb-4 text-blue-600">{task.title}</h1>

        {isEditing ? (
          <>
            <textarea
              value={editedContent}
              onChange={(e) => setEditedContent(e.target.value)}
              className="border w-full p-3 rounded-lg mb-3"
              rows="10"
            />
            <div className="flex gap-3">
              <button
                onClick={handleSave}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg"
              >
                Simpan
              </button>
              <button
                onClick={() => setIsEditing(false)}
                className="bg-gray-400 text-white px-4 py-2 rounded-lg"
              >
                Batal
              </button>
            </div>
          </>
        ) : (
          <>
            <p className="whitespace-pre-line mb-4">{task.content}</p>
            <button
              onClick={() => setIsEditing(true)}
              className="bg-yellow-500 text-white px-4 py-2 rounded-lg"
            >
              Edit
            </button>
          </>
        )}
      </div>
    </main>
  );
}
