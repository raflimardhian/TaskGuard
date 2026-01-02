// src/ui/components/AdminTaskList.tsx
import { Link } from 'react-router';
import type { Task } from '../../domain/task/task.types';

export function AdminTaskList({ tasks }: { tasks: Task[] }) {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 overflow-hidden shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800">
              <th className="px-6 py-4 text-xs font-bold uppercase text-slate-500">Task</th>
              <th className="px-6 py-4 text-xs font-bold uppercase text-slate-500">Owner (User ID)</th>
              <th className="px-6 py-4 text-xs font-bold uppercase text-slate-500">Status</th>
              <th className="px-6 py-4 text-xs font-bold uppercase text-slate-500 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {tasks.map((task) => (
              <tr key={task.id} className="hover:bg-slate-50/50 transition-colors group">
                <td className="px-6 py-4">
                  <p className="font-bold text-slate-800 dark:text-slate-100">{task.title}</p>
                  <p className="text-xs text-slate-500 line-clamp-1">{task.description}</p>
                </td>
                <td className="px-6 py-4">
                  {/* Menampilkan User ID sebagai identitas pembuat tugas */}
                  <span className="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded text-xs font-mono text-slate-600 dark:text-slate-400">
                    UID: {task.userId}
                  </span>
                </td>
                <td className="px-6 py-4">
                  {/* Logika pengecekan boolean langsung */}
                  {task.isCompleted ? (
                    <span className="text-emerald-600 text-xs font-bold flex items-center gap-1">
                      <span className="w-2 h-2 bg-emerald-500 rounded-full"></span> Selesai
                    </span>
                  ) : (
                    <span className="text-amber-600 text-xs font-bold flex items-center gap-1">
                      <span className="w-2 h-2 bg-amber-500 rounded-full"></span> Menunggu
                    </span>
                  )}
                </td>
                <td className="px-6 py-4 text-right">
                    <Link to='/edit/:id'>
                      <button className="text-slate-400 hover:text-indigo-600 p-2 cursor-pointer transition-all">Ubah</button>
                    </Link> 
                    <button className="text-slate-400 hover:text-red-600 p-2 cursor-pointer transition-all">Hapus</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}