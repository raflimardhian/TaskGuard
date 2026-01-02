import { useState } from 'react';
import { DashboardStats } from '../ui/components/DashboardStats';
import { AdminTaskToolbar } from '../ui/components/AdminTaskToolbar';
import { AdminTaskList } from '../ui/components/AdminTaskList';
import { UserListPage } from './userListPage';
import { LogoutButton } from '../ui/components/LogoutButton';

export function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState<'tasks' | 'users'>('tasks');
  
  const dummyTasks = [
    { 
      id: 1, 
      title: "Barang Barang", 
      description: "Barang datang dengan kondisi rusak", 
      isCompleted: false, 
      dueDate: "2026-01-05 23:59:59",
      userId: 3 
    },
    { 
      id: 2, 
      title: "Barang Barang ini", 
      description: "Barang datang dengan kondisi rusak parah sekali", 
      isCompleted: false, 
      dueDate: "2026-01-05 23:59:59",
      userId: 3 
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex transition-colors duration-300">
      <aside className="bg-slate-900 border-r border-slate-800 w-64 hidden md:block">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-10 text-indigo-400 font-black text-xl">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg text-white flex items-center justify-center text-sm shadow-lg shadow-indigo-500/20">TG</div>
            TaskGuard
          </div>
          
          <nav className="space-y-1">
            <button 
              onClick={() => setActiveTab('tasks')}
              className={`w-full text-left px-4 py-3 rounded-xl font-bold text-sm cursor-pointer transition-all ${
                activeTab === 'tasks' 
                ? 'bg-indigo-900/30 text-indigo-400 border border-indigo-900/50' 
                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
              }`}
            >
              📊 Tasks Dashboard
            </button>
            <button 
              onClick={() => setActiveTab('users')}
              className={`w-full text-left px-4 py-3 rounded-xl font-bold text-sm cursor-pointer transition-all ${
                activeTab === 'users' 
                ? 'bg-indigo-900/30 text-indigo-400 border border-indigo-900/50' 
                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
              }`}
            >
              👥 User Management
            </button>
          </nav>
        </div>
      </aside>

      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        <header className="h-16 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-8">
          <h1 className="text-lg font-black text-white">Admin Dashboard</h1>
          
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3 border-l border-slate-800 pl-6">
              <LogoutButton variant="full" />
              <div className="text-right hidden sm:block">
                <p className="text-xs font-black text-white uppercase tracking-tighter leading-none">Admin</p>
                <p className="text-[10px] text-slate-500 font-bold uppercase mt-1">Super User</p>
              </div>
              <div className="w-9 h-9 bg-slate-800 rounded-full border border-slate-700 shadow-xl overflow-hidden flex items-center justify-center border-2 border-indigo-500/20">
                <span className="text-xs">👤</span>
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 bg-slate-950/50">
          <div className="max-w-7xl mx-auto">
            {activeTab === 'tasks' ? (
              <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 space-y-6">
                <DashboardStats />
                <AdminTaskToolbar />
                <AdminTaskList tasks={dummyTasks} />
              </div>
            ) : (
              <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
                <UserListPage />
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}