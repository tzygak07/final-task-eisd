"use client";

// components/TodoForm.tsx
// Form sederhana untuk menambahkan todo baru (POST)

import { useState } from "react";

interface Props {
  onAdd: (title: string) => Promise<void>;
}

export default function TodoForm({ onAdd }: Props) {
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError("Judul tidak boleh kosong.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      await onAdd(title.trim());
      setTitle("");
    } catch {
      setError("Gagal menambahkan. Coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <input
        id="todo-input"
        type="text"
        value={title}
        onChange={(e) => { setTitle(e.target.value); setError(""); }}
        placeholder="Tambah aktivitas baru..."
        disabled={loading}
        className={`todo-input${error ? " todo-input--error" : ""}`}
        aria-label="Judul todo baru"
      />
      <button
        id="add-todo-btn"
        type="submit"
        disabled={loading}
        className="btn-primary"
      >
        {loading ? "..." : "+ Tambah"}
      </button>
      {error && <p className="form-error" role="alert">{error}</p>}
    </form>
  );
}
