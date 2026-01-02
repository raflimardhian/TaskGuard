import { create } from 'zustand';
import { taskApi } from '../infra/task/task.api';

interface Task {
    id: number | string;
    title: string;
    description: string;
    dueDate: string;
    isCompleted: boolean;
    userId: number;
}

interface TaskState {
    tasks: Task[];
    isLoading: boolean;
    fetchTasks: () => Promise<void>;
    addTask: (task: Partial<Task>) => Promise<void>;
    updateTask: (id: number | string, data: Partial<Task>) => Promise<void>;
    deleteTask: (id: number | string) => Promise<void>;
    toggleTaskStatus: (taskId: number | string, currentStatus: boolean) => Promise<void>;
}

export const useTaskStore = create<TaskState>((set, get) => ({
    tasks: [],
    isLoading: false,

    fetchTasks: async () => {
        set({ isLoading: true });
        try {
            const response = await taskApi.findAll();
            // Menangani berbagai format response backend
            const tasksArray = Array.isArray(response) ? response : (response.data || []);
            set({ tasks: tasksArray, isLoading: false });
        } catch (error) {
            console.error("Error fetching tasks:", error);
            set({ isLoading: false });
        }
    },

    addTask: async (newTask) => {
        try {
            const response = await taskApi.create(newTask);
            const createdTask = response.data || response;
            set((state) => ({ tasks: [...state.tasks, createdTask] }));
        } catch (error) {
            console.error("Error adding task:", error);
        }
    },

    updateTask: async (id, data) => {
        try {
            const response = await taskApi.update(id, data);
            const updated = response.data || response;
            set((state) => ({
                tasks: state.tasks.map((t) => (t.id === id ? updated : t)),
            }));
        } catch (error) {
            console.error("Error updating task:", error);
        }
    },

    deleteTask: async (id) => {
        try {
            const response = await taskApi.remove(id);
            if (response.ok) {
                set((state) => ({
                    tasks: state.tasks.filter((t) => t.id !== id),
                }));
            }
        } catch (error) {
            console.error("Error deleting task:", error);
        }
    },

    toggleTaskStatus: async (taskId, currentStatus) => {
        try {
            // Menggunakan fungsi update yang sudah ada
            const response = await taskApi.update(taskId, {
                isCompleted: !currentStatus 
            });
            
            const updatedTask = response.data || response;
            const { tasks } = get();
            
            set({ 
                tasks: tasks.map((task) => 
                    task.id === taskId ? { ...task, isCompleted: updatedTask.isCompleted } : task
                ) 
            });
        } catch (error) {
            console.error("Gagal update status:", error);
            alert("Gagal mengubah status tugas");
        }
    }
}));