import { TaskCard } from "../components/TaskCards";
export const TaskPage = () => {
  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <header>
        <h1 className="text-3xl font-extrabold">Halo, User! 👋</h1>
        <p className="text-slate-500 dark:text-slate-400">Kamu punya 3 tugas yang belum selesai hari ini.</p>
      </header>

      {/* Stats & Filter Bar */}
      <div className="flex flex-col md:flex-row gap-4 md:items-center justify-between">
        <div className="flex p-1 bg-slate-200/50 dark:bg-slate-800/50 rounded-xl w-fit">
          {['All', 'Active', 'Completed'].map((tab) => (
            <button
              key={tab}
              className={`px-6 py-2 rounded-lg text-sm font-medium transition ${
                tab === 'All' ? 'bg-white dark:bg-slate-700 shadow-sm' : 'opacity-60 hover:opacity-100'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-xl font-semibold shadow-lg shadow-indigo-500/20 transition active:scale-95">
          + Add New Task
        </button>
      </div>

      {/* Task List (Grid Layout - Poin 2.4) */}
      <div className="grid gap-4">
        {[1, 2, 3].map((item) => (
          <TaskCard key={item} />
        ))}
      </div>
    </div>
  );
};