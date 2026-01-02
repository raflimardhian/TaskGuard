import { useEffect, useState } from 'react'; 
import { useTaskStore } from '../../store/useTaskStore';
import { useAuthStore } from '../../store/useAuthStore';
import { TaskList } from '../task/TaskList'
import { LogoutButton } from '../components/LogoutButton';

export function TaskPageContainer() {
  const { tasks, fetchTasks, isLoading } = useTaskStore();
  const { user } = useAuthStore(); 
  
  const [activeTab, setActiveTab] = useState('All');

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const filteredTasks = tasks.filter((task: any) => {
    if (activeTab === 'Active') return task.isCompleted === false;
    if (activeTab === 'Completed') return task.isCompleted === true;
    return true; 
  });

  const getInitials = (name: string) => {
    return name?.split(' ').map(n => n[0]).join('').toUpperCase() || '??';
  };

  return (
    <div className="max-w-5xl mx-auto space-y-10 animate-in fade-in duration-700 py-10 px-4">
      
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white transition-colors">
            My Tasks
          </h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium transition-colors">
            Manage and secure your daily productivity.
          </p>
        </div>
        
        <div className="flex items-center gap-4">
            <LogoutButton/>
            
            <div className="flex items-center gap-3 bg-white dark:bg-slate-900 p-2 pr-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm transition-all">
            <div className="w-12 h-12 bg-linear-to-tr from-indigo-600 to-violet-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-inner">
                {getInitials(user?.username || 'User')}
            </div>
            <div>
                <p className="text-[10px] text-slate-400 dark:text-slate-500 font-black uppercase tracking-wider">User Profile</p>
                <p className="text-sm font-bold text-slate-700 dark:text-slate-200 transition-colors">
                    {user?.username || 'Guest'}
                </p>
            </div>
            </div>
        </div>
      </header>

      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-100/50 dark:bg-slate-900/40 p-2 rounded-3xl backdrop-blur-md border border-slate-200/50 dark:border-slate-800/50 transition-colors">
        
        <div className="flex bg-white dark:bg-slate-800 p-1 rounded-2xl shadow-sm w-full sm:w-auto border border-slate-100 dark:border-slate-700 transition-colors">
          {['All', 'Active', 'Completed'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)} 
              className={`flex-1 sm:flex-none px-6 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                activeTab === tab 
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 dark:shadow-none' 
                : 'text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        
        <button className="w-full sm:w-auto px-8 py-3 bg-slate-900 dark:bg-indigo-600 text-white dark:text-white rounded-2xl font-bold hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-slate-200 dark:shadow-none cursor-pointer">
          + Create New Task
        </button>
      </div>

      <section>
        {isLoading ? (
          <div className="flex flex-col items-center py-20 gap-4">
              <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
              <p className="dark:text-white font-medium">Loading tasks...</p>
          </div>
        ) : (
          <TaskList tasks={filteredTasks} />
        )}
      </section>
    </div>
  )
}