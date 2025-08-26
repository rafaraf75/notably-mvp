"use client";

import { useState } from "react";
import { supabase } from "../../lib/supabaseClient";

export default function UploadCard({ onUploaded }: { onUploaded: () => void }) {
  const [title, setTitle] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleUpload() {
    if (!file || !title) return alert("Dodaj tytuł i plik!");

    setLoading(true);
    try {
      // 1. Upload do bucketu "audio"
      const { data, error } = await supabase.storage
        .from("audio")
        .upload(`${Date.now()}-${file.name}`, file);

      if (error) throw error;

      // 2. Tworzymy rekord w DB
      const res = await fetch("/api/meetings/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, filePath: data.path }),
      });

      if (!res.ok) throw new Error("Nie udało się zapisać w DB");

      setTitle("");
      setFile(null);
      onUploaded(); // odśwież listę
    } catch (err) {
      console.error(err);
      alert("Błąd przy uploadzie");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-4 border rounded-xl shadow-sm flex flex-col gap-3">
      <input
        type="text"
        placeholder="Tytuł spotkania"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border p-2 rounded"
      />
      <input type="file" accept="audio/*" onChange={(e) => setFile(e.target.files?.[0] || null)} />
      {loading && <p>Przesyłanie...</p>}
      <button
        onClick={handleUpload}
        disabled={loading}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        {loading ? "Wysyłanie..." : "Wyślij"}
      </button>
    </div>
  );
}
