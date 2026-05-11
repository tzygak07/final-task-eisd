// routes/todos.js
// Router untuk semua endpoint /api/todos

const express = require("express");
const { v4: uuidv4 } = require("uuid");

const router = express.Router();

// ── In-Memory Storage ───────────────────────────────────────
// Data tersimpan sementara di array ini (hilang saat server restart)
let todos = [
  {
    id: uuidv4(),
    title: "Belajar Next.js App Router",
    completed: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: uuidv4(),
    title: "Buat REST API dengan Express.js",
    completed: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: uuidv4(),
    title: "Integrasikan Frontend dan Backend",
    completed: false,
    createdAt: new Date().toISOString(),
  },
];

// ── GET /api/todos ──────────────────────────────────────────
// Mengembalikan seluruh daftar todo
router.get("/", (req, res) => {
  res.json({
    success: true,
    count: todos.length,
    data: todos,
  });
});

// ── POST /api/todos ─────────────────────────────────────────
// Membuat todo baru dari { title } di request body
router.post("/", (req, res) => {
  const { title } = req.body;

  if (!title || title.trim() === "") {
    return res.status(400).json({
      success: false,
      message: "Title tidak boleh kosong",
    });
  }

  const newTodo = {
    id: uuidv4(),
    title: title.trim(),
    completed: false,
    createdAt: new Date().toISOString(),
  };

  todos.push(newTodo);

  res.status(201).json({
    success: true,
    message: "Todo berhasil ditambahkan",
    data: newTodo,
  });
});

// ── PATCH /api/todos/:id ────────────────────────────────────
// Toggle status completed (selesai ↔ belum) dari todo tertentu
router.patch("/:id", (req, res) => {
  const { id } = req.params;

  const todo = todos.find((t) => t.id === id);

  if (!todo) {
    return res.status(404).json({
      success: false,
      message: "Todo tidak ditemukan",
    });
  }

  // Balik nilai completed
  todo.completed = !todo.completed;

  res.json({
    success: true,
    message: `Todo ditandai ${todo.completed ? "selesai" : "belum selesai"}`,
    data: todo,
  });
});

module.exports = router;
