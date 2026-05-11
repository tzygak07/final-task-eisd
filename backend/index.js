// ============================================================
// index.js – Entry Point Backend Express.js
// Menjalankan server REST API untuk aplikasi Todo List
// ============================================================

const express = require("express");
const cors = require("cors");
const todosRouter = require("./routes/todos");

const app = express();
const PORT = process.env.PORT || 5000;

// ── Middleware ──────────────────────────────────────────────
// Aktifkan CORS agar frontend (Next.js) bisa mengakses API ini
app.use(cors());

// Parse request body berformat JSON
app.use(express.json());

// ── Routes ─────────────────────────────────────────────────
// Semua endpoint /api/todos ditangani oleh router todos
app.use("/api/todos", todosRouter);

// ── Health Check ────────────────────────────────────────────
app.get("/", (req, res) => {
  res.json({
    message: "Todo API is running! 🚀",
    version: "1.0.0",
    endpoints: {
      getAllTodos: "GET /api/todos",
      createTodo: "POST /api/todos",
    },
  });
});

// ── Start Server ────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅ Backend berjalan di http://localhost:${PORT}`);
});
