// src/ui/components/AdminTaskForm.tsx
import { type Task } from '../../domain/task/task.types';

type Props = {
  selectedTask: Task | null;
  onUpdateStatus: (id: number, status: boolean) => void;
}

export function AdminTaskForm({ selectedTask, onUpdateStatus }: Props) {
  if (!selectedTask) {
    return (
      <div className="text-center py-10 border-2 border-dashed border-slate-200 rounded-[2rem]">
        <p className="text-sm text-slate-400 font-medium">Pilih tugas dari tabel untuk memperbarui status</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
      <div>
        <h3 className="text-lg font-black text-slate-900 dark:text-white">Update Status</h3>
        <p className="text-xs text-slate-500 font-medium italic">Task ID: #{selectedTask.id}</p>
      </div>

      <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800">
        <label className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Owner (User ID)</label>
        <p className="text-sm font-bold text-slate-700 dark:text-slate-300">User #{selectedTask.userId}</p>
      </div>

      <div className="space-y-1">
        <label className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Task Title</label>
        <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">{selectedTask.title}</p>
      </div>

      <hr className="border-slate-100 dark:border-slate-800" />

      <div className="space-y-3">
        <label className="text-[10px] font-black uppercase text-slate-400 tracking-wider ml-1">Set Progress</label>
        <button 
          onClick={() => onUpdateStatus(selectedTask.id, !selectedTask.isCompleted)}
          className={`w-full flex items-center justify-between p-4 rounded-2xl border-2 transition-all cursor-pointer group
            ${selectedTask.isCompleted 
              ? 'bg-emerald-50 border-emerald-200 text-emerald-700' 
              : 'bg-amber-50 border-amber-200 text-amber-700'}
          `}
        >
          <span className="font-bold text-sm">
            {selectedTask.isCompleted ? 'Mark as Pending' : 'Mark as Completed'}
          </span>
          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-transform group-active:scale-90
            ${selectedTask.isCompleted ? 'border-emerald-500 bg-emerald-500' : 'border-amber-500'}
          `}>
            {selectedTask.isCompleted && (
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
              </svg>
            )}
          </div>
        </button>
      </div>

      <p className="text-[10px] text-center text-slate-400 font-medium">
        Perubahan akan langsung disimpan ke database melalui API
      </p>
    </div>
  );
}