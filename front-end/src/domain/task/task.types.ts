// src/domain/task/task.types.ts
export type Task = {
  id: number;
  title: string;
  description: string;
  isCompleted: boolean; // 0 untuk false, 1 untuk true sesuai gambar
  dueDate: string;
  createdAt: string;
  updatedAt: string;
  userId: number;
}