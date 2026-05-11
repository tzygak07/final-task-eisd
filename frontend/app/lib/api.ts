// lib/api.ts
// Semua fungsi komunikasi HTTP ke backend Express.js dikumpulkan di sini.
// Tidak ada fetch yang tersebar di komponen lain.

import type { Todo, ApiResponse } from "../types/todo";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

// ── GET /api/todos ──────────────────────────────────────────
// Mengambil seluruh daftar todo dari backend
export async function fetchTodos(): Promise<ApiResponse<Todo[]>> {
  const res = await fetch(`${BASE_URL}/api/todos`);
  if (!res.ok) throw new Error(`Gagal mengambil data (${res.status})`);
  return res.json();
}

// ── POST /api/todos ─────────────────────────────────────────
// Menambahkan todo baru ke backend
export async function createTodo(title: string): Promise<ApiResponse<Todo>> {
  const res = await fetch(`${BASE_URL}/api/todos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message ?? "Gagal menambahkan todo");
  return json;
}

// ── PATCH /api/todos/:id ────────────────────────────────────
// Toggle status selesai/belum dari sebuah todo
export async function toggleTodo(id: string): Promise<ApiResponse<Todo>> {
  const res = await fetch(`${BASE_URL}/api/todos/${id}`, {
    method: "PATCH",
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message ?? "Gagal mengupdate todo");
  return json;
}
