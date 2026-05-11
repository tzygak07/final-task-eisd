"use client";

// hooks/useTodos.ts
// Custom hook yang mengelola semua state dan logic todo.
// Komponen UI hanya perlu memanggil hook ini, tidak perlu tahu soal fetch.

import { useState, useEffect, useCallback } from "react";
import type { Todo } from "../types/todo";
import { fetchTodos, createTodo, toggleTodo } from "../lib/api";

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Ambil semua todo dari backend
  const loadTodos = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const json = await fetchTodos();
      setTodos(json.data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Tidak dapat terhubung ke server."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // Jalankan saat komponen pertama kali di-render
  useEffect(() => {
    loadTodos();
  }, [loadTodos]);

  // Tambah todo baru
  const addTodo = async (title: string) => {
    const json = await createTodo(title);
    // Tambahkan ke awal list tanpa perlu reload
    setTodos((prev) => [json.data, ...prev]);
  };

  // Toggle status selesai todo
  const completeTodo = async (id: string) => {
    const json = await toggleTodo(id);
    // Update hanya item yang berubah
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? json.data : t))
    );
  };

  const completedCount = todos.filter((t) => t.completed).length;
  const activeCount = todos.filter((t) => !t.completed).length;

  return {
    todos,
    loading,
    error,
    totalCount: todos.length,
    completedCount,
    activeCount,
    addTodo,
    completeTodo,
    refresh: loadTodos,
  };
}
