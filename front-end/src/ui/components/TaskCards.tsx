// src/ui/components/TaskCard.tsx
export const TaskCard = () => {
  return (
    <div className="group p-5 bg-white dark:bg-slate-900 border dark:border-slate-800 rounded-2xl hover:border-indigo-500 dark:hover:border-indigo-500 transition-all shadow-sm flex gap-4 items-start">
      <input 
        type="checkbox" 
        className="mt-1.5 w-5 h-5 rounded-md border-slate-300 dark:border-slate-700 text-indigo-600 focus:ring-indigo-500 cursor-pointer" 
      />
      
      <div className="flex-1 min-w-0">
        <h3 className="font-bold text-lg leading-tight group-hover:text-indigo-600 transition">
          Selesaikan Laporan Proyek Guard
        </h3>
        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1 break-words line-clamp-2">
          Deskripsi tugas yang sangat panjang akan dipotong secara otomatis agar tidak merusak grid visual sesuai dengan kriteria tugas.
        </p>
        <div className="mt-3 flex items-center gap-3">
          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded">
            Low Priority
          </span>
          <span className="text-xs text-slate-400">Due Dec 31, 2025</span>
        </div>
      </div>

      <button className="opacity-0 group-hover:opacity-100 p-2 hover:bg-red-50 dark:hover:bg-red-900/20 text-red-500 rounded-lg transition">
        🗑️
      </button>
    </div>
  );
};