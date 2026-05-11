// types/todo.ts
// Definisi tipe data Todo yang digunakan di seluruh aplikasi

export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  count?: number;
  data: T;
}
