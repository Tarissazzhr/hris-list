"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";


export default function rekap() {
  const [absenFile, setAbsenFile] = useState(null);
  const [cutiFile, setCutiFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const BACKEND_URL = "https://web-production-0aa2f.up.railway.app/rekap"; // ganti dengan URL backend kamu

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!absenFile || !cutiFile) {
      alert("Please select both files (attendance & leave)!");
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append("absen_file", absenFile);
    formData.append("cuti_file", cutiFile);

    try {
      const res = await fetch(BACKEND_URL, {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const err = await res.json();
        alert("Failed to generate recap: " + (err.detail || res.statusText));
        setLoading(false);
        return;
      }

      // Download file
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "recap.xlsx";
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error(error);
      alert("An error occurred while generating the recap.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto p-8 bg-white rounded-2xl shadow-md mt-12">
      {/* Back Button */}
      <button
        onClick={() => router.back()}
        className="mb-6 text-gray-600 hover:text-gray-800 font-medium flex items-center gap-2"
      >
        ← Back
      </button>
      <h1 className="text-2xl font-bold text-center text-blue-600 mb-6">
        Recap Attendance
      </h1>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-5"
      >
        {/* Attendance File */}
        <div className="flex flex-col gap-2">
          <label className="font-medium text-gray-700">Attendance File:</label>
          <input
            type="file"
            accept=".xlsx"
            onChange={(e) => setAbsenFile(e.target.files && e.target.files[0])}
            className="border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          />
        </div>

        {/* Leave File */}
        <div className="flex flex-col gap-2">
          <label className="font-medium text-gray-700">Leave File:</label>
          <input
            type="file"
            accept=".xlsx"
            onChange={(e) => setCutiFile(e.target.files && e.target.files[0])}
            className="border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="mt-4 bg-blue-600 text-white font-medium py-3 rounded-xl hover:bg-blue-700 transition shadow-md disabled:opacity-50"
        >
          {loading ? "Wait Ya..." : "Generate Recap"}
        </button>
      </form>
    </div>

  );
}
