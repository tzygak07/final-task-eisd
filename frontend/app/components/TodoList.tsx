"use client";

// components/TodoList.tsx
// Menampilkan daftar todo dengan state: loading, error, kosong, atau berisi

import type { Todo } from "../types/todo";
import TodoItem from "./TodoItem";

interface Props {
  todos: Todo[];
  loading: boolean;
  error: string;
  onToggle: (id: string) => Promise<void>;
}

export default function TodoList({ todos, loading, error, onToggle }: Props) {
  if (loading) {
    return <p className="state-msg">Memuat...</p>;
  }

  if (error) {
    return (
      <div className="state-error" role="alert">
        <p>⚠ {error}</p>
        <p className="state-hint">Pastikan backend berjalan di port 5000.</p>
      </div>
    );
  }

  if (todos.length === 0) {
    return (
      <p className="state-msg state-empty">
        Belum ada todo. Tambahkan satu di atas!
      </p>
    );
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onToggle={onToggle} />
      ))}
    </ul>
  );
}
