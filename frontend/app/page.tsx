// app/page.tsx
// Halaman utama – hanya menyusun layout & menggunakan hook useTodos.
// Tidak ada logic fetch atau state management di sini.

"use client";

import { useTodos } from "./hooks/useTodos";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

export default function HomePage() {
  const {
    todos,
    loading,
    error,
    totalCount,
    completedCount,
    activeCount,
    addTodo,
    completeTodo,
    refresh,
  } = useTodos();

  return (
    <main className="container">
      {/* Header */}
      <header className="header">
        <h1 className="app-title">Todo List</h1>
        <p className="app-subtitle">Next.js + Express.js</p>
      </header>

      {/* Stats */}
      {!loading && !error && (
        <div className="stats-bar">
          <span>{totalCount} total</span>
          <span className="dot">·</span>
          <span>{activeCount} aktif</span>
          <span className="dot">·</span>
          <span className="stat-done">{completedCount} selesai</span>
        </div>
      )}

      {/* Form tambah todo */}
      <TodoForm onAdd={addTodo} />

      {/* Divider + judul daftar */}
      <div className="list-header">
        <span className="list-label">Daftar Todo</span>
        <button
          id="refresh-btn"
          className="btn-ghost"
          onClick={refresh}
          disabled={loading}
          aria-label="Refresh"
        >
          ↻
        </button>
      </div>

      {/* Daftar todo */}
      <TodoList
        todos={todos}
        loading={loading}
        error={error}
        onToggle={completeTodo}
      />

      {/* Footer */}
      <footer className="footer">
        Klik item untuk tandai selesai
      </footer>
    </main>
  );
}
