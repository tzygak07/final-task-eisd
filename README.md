# 📝 Todo List App – Fullstack Next.js + Express.js

> Tugas Akhir EISD | Fullstack Web Development

## 📌 Deskripsi Singkat

Aplikasi **To-Do List** fullstack yang dibangun menggunakan **Next.js** sebagai Frontend dan **Express.js** sebagai Backend REST API. Keduanya berada dalam **satu repository GitHub**, terkoneksi melalui **Fetch API** dengan format data **JSON**.

---

## 🏗️ Arsitektur Aplikasi

```
┌─────────────────────────────────────────────┐
│              Browser (User)                 │
│                                             │
│  Next.js Frontend (localhost:3000)          │
│  ┌─────────────────────────────────────┐    │
│  │  app/page.tsx                       │    │
│  │  ├── GET /api/todos → fetch todos   │    │
│  │  └── POST /api/todos → add todo     │    │
│  └──────────────┬──────────────────────┘    │
│                 │ Fetch API (HTTP/JSON)      │
└─────────────────│───────────────────────────┘
                  │
┌─────────────────▼───────────────────────────┐
│  Express.js Backend (localhost:5000)         │
│  ┌─────────────────────────────────────┐    │
│  │  routes/todos.js                    │    │
│  │  ├── GET  /api/todos → array todos  │    │
│  │  └── POST /api/todos → push & return│    │
│  └──────────────┬──────────────────────┘    │
│                 │ In-Memory Array            │
│              [ { id, title, ... } ]         │
└─────────────────────────────────────────────┘
```

---

## ⚙️ Tech Stack

| Layer      | Teknologi              | Versi  |
|------------|------------------------|--------|
| Frontend   | Next.js (App Router)   | 16.x   |
| UI Styling | Tailwind CSS           | v4     |
| Backend    | Express.js             | 4.x    |
| Runtime    | Node.js                | ≥18    |
| API Format | REST API + JSON        | -      |
| Koneksi    | Fetch API (browser)    | -      |
| Deployment | Vercel (FE) + Railway  | -      |

---

## 🗂️ Struktur Repository

```
/final-task-eisd
│
├── /frontend                 ← Next.js App
│   ├── app/
│   │   ├── components/
│   │   │   ├── TodoForm.tsx  ← Form tambah todo (POST)
│   │   │   └── TodoList.tsx  ← Daftar todo (GET)
│   │   ├── globals.css       ← Design system
│   │   ├── layout.tsx        ← Root layout
│   │   └── page.tsx          ← Halaman utama
│   ├── .env.local            ← URL backend (lokal)
│   └── package.json
│
├── /backend                  ← Express.js API
│   ├── routes/
│   │   └── todos.js          ← Router GET & POST /api/todos
│   ├── index.js              ← Entry point server
│   └── package.json
│
├── README.md
└── .gitignore
```

---

## 🚀 Cara Menjalankan Secara Lokal

### Prasyarat
- Node.js v18 atau lebih baru
- npm v8 atau lebih baru

---

### 1️⃣ Clone Repository

```bash
git clone https://github.com/USERNAME/final-task-eisd.git
cd final-task-eisd
```

---

### 2️⃣ Jalankan Backend (Express.js)

```bash
# Masuk ke folder backend
cd backend

# Install dependencies
npm install

# Jalankan server (mode development dengan nodemon)
npm run dev

# Server berjalan di: http://localhost:5000
```

> Untuk production: `npm start`

---

### 3️⃣ Jalankan Frontend (Next.js)

Buka terminal **baru**, lalu:

```bash
# Dari root folder
cd frontend

# Install dependencies
npm install

# Jalankan Next.js development server
npm run dev

# Buka di browser: http://localhost:3000
```

---

### 🌐 Environment Variables Frontend

Buat file `frontend/.env.local` (sudah tersedia):

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Saat deploy ke **Vercel**, set environment variable:
```
NEXT_PUBLIC_API_URL=https://your-backend.railway.app
```

---

## 📡 Contoh Response JSON API

### GET /api/todos

```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "id": "a1b2c3d4-...",
      "title": "Belajar Next.js App Router",
      "completed": false,
      "createdAt": "2026-05-11T07:00:00.000Z"
    }
  ]
}
```

### POST /api/todos

**Request Body:**
```json
{ "title": "Buat presentasi tugas" }
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Todo berhasil ditambahkan",
  "data": {
    "id": "x9y8z7w6-...",
    "title": "Buat presentasi tugas",
    "completed": false,
    "createdAt": "2026-05-11T08:00:00.000Z"
  }
}
```

---

## 🌐 Deployment

| Layer    | Platform | URL                                      |
|----------|----------|------------------------------------------|
| Frontend | Vercel   | `https://final-task-eisd.vercel.app`     |
| Backend  | Railway  | `https://final-task-eisd.railway.app`    |

---

## 👤 Informasi Mahasiswa

| Field    | Info                           |
|----------|--------------------------------|
| Nama     | _(Nama Mahasiswa)_             |
| NIM      | _(NIM)_                        |
| Mata Kuliah | EISD – Fullstack Development|
| Dosen    | _(Nama Dosen)_                 |

---

*Dibuat dengan ♥ menggunakan Next.js + Express.js*
