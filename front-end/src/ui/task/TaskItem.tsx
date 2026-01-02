import { Link } from 'react-router'
import type { Task } from '../../domain/task/task.types'

type Props = {
    task: Task
}

export function TaskItem({ task }: Props) {
    // Menyesuaikan dengan database Anda yang menggunakan boolean atau string status
    const isCompleted = task.isCompleted || task.status === 'completed'

    return (
        <div className={`
            group flex items-center gap-4 p-5 mb-3 transition-all duration-300
            bg-white dark:bg-slate-900 
            border border-slate-100 dark:border-slate-800
            hover:border-indigo-200 dark:hover:border-indigo-900/50
            rounded-[1.5rem] shadow-sm hover:shadow-md
        `}>
            {/* Custom Checkbox Design */}
            <div className="relative flex items-center">
                <input 
                    type="checkbox" 
                    checked={isCompleted} 
                    readOnly
                    className="peer w-6 h-6 rounded-full border-2 border-slate-200 dark:border-slate-700 
                             checked:bg-indigo-600 checked:border-indigo-600 appearance-none 
                             cursor-pointer transition-all duration-200"
                />
                <svg 
                    className="absolute w-4 h-4 text-white opacity-0 peer-checked:opacity-100 pointer-events-none left-1" 
                    fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="4"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
            </div>

            {/* Task Info */}
            <div className="flex-1 min-w-0">
                <p className={`
                    font-bold truncate transition-all duration-300
                    text-slate-800 dark:text-slate-100
                    ${isCompleted ? 'line-through opacity-40' : ''}
                `}>
                    {task.title}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium line-clamp-1">
                    {task.description}
                </p>
                
                {/* Meta Info (User ID & Date) */}
                <div className="flex gap-3 mt-2">
                    <span className="text-[10px] font-black uppercase tracking-widest text-indigo-500 bg-indigo-50 dark:bg-indigo-900/30 px-2 py-0.5 rounded">
                        UID: {task.userId}
                    </span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">
                        Due: {new Date(task.dueDate).toLocaleDateString('id-ID')}
                    </span>
                </div>
            </div>

            {/* Action Buttons (Muncul saat hover di desktop) */}
            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <Link to='/edit/:id' className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded-lg transition-colors cursor-pointer">
                    <span className="text-xs font-bold">Ubah</span>
                </Link>
                <button className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors cursor-pointer">
                    <span className="text-xs font-bold">Hapus</span>
                </button>
            </div>
        </div>
    )
}