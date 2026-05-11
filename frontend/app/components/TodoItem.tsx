"use client";

// components/TodoItem.tsx
// Satu item todo – bisa diklik untuk toggle selesai/belum

import type { Todo } from "../types/todo";

interface Props {
  todo: Todo;
  onToggle: (id: string) => Promise<void>;
}

export default function TodoItem({ todo, onToggle }: Props) {
  const handleClick = () => onToggle(todo.id);

  return (
    <li
      className={`todo-item${todo.completed ? " todo-item--done" : ""}`}
      onClick={handleClick}
      role="button"
      aria-pressed={todo.completed}
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && handleClick()}
      title={todo.completed ? "Klik untuk batalkan" : "Klik untuk selesaikan"}
    >
      {/* Checkbox visual */}
      <span className={`todo-check${todo.completed ? " todo-check--done" : ""}`} aria-hidden="true">
        {todo.completed && "✓"}
      </span>

      {/* Judul todo */}
      <span className="todo-title">{todo.title}</span>

      {/* Badge status */}
      <span className={`todo-badge${todo.completed ? " todo-badge--done" : ""}`}>
        {todo.completed ? "Selesai" : "Aktif"}
      </span>
    </li>
  );
}
