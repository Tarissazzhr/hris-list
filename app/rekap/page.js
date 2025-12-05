"use client";
import { useState } from "react";

export default function rekap() {
  const [absenFile, setAbsenFile] = useState(null);
  const [cutiFile, setCutiFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const BACKEND_URL = "https://web-production-0aa2f.up.railway.app/rekap"; // ganti dengan URL backend kamu

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!absenFile || !cutiFile) {
      alert("Pilih kedua file (absen & cuti)!");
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
        alert("Gagal generate rekap: " + (err.detail || res.statusText));
        setLoading(false);
        return;
      }

      // Download file
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "rekap.xlsx";
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error(error);
      alert("Terjadi error saat generate rekap.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "2rem", maxWidth: "600px", margin: "0 auto" }}>
      <h1>Rekap Absensi</h1>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <div>
          <label>File Absen: </label>
          <input type="file" accept=".xlsx" onChange={(e) => setAbsenFile(e.target.files && e.target.files[0])} />
        </div>
        <div>
          <label>File Cuti: </label>
          <input type="file" accept=".xlsx" onChange={(e) => setCutiFile(e.target.files && e.target.files[0])} />
        </div>
        <button type="submit" disabled={loading}>
          {loading ? "Sedang diproses..." : "Generate Rekap"}
        </button>
      </form>
    </div>
  );
}
