import { useAuthStore } from '../../store/useAuthStore';
import { useNavigate } from 'react-router';

interface LogoutButtonProps {
    variant?: 'icon' | 'full';
    className?: string;
    }

    export function LogoutButton({ variant = 'full', className = '' }: LogoutButtonProps) {
    const logout = useAuthStore((state) => state.logout);
    const navigate = useNavigate();

    const handleLogout = () => {
        const confirmLogout = window.confirm("Apakah Anda yakin ingin keluar?");
        if (confirmLogout) {
        logout();
        navigate('/login');
        }
    };

    const icon = (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" />
        </svg>
    );

    if (variant === 'icon') {
        return (
        <button 
            onClick={handleLogout}
            className={`flex items-center justify-center w-11 h-11 rounded-2xl bg-red-50 dark:bg-red-900/10 text-red-600 dark:text-red-400 border border-red-100 dark:border-red-900/20 hover:bg-red-600 hover:text-white transition-all cursor-pointer active:scale-95 ${className}`}
            title="Logout"
        >
            {icon}
        </button>
        );
    }

    return (
        <button 
        onClick={handleLogout}
        className={`flex items-center gap-2 px-5 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-red-600 text-slate-600 dark:text-slate-300 hover:text-white rounded-xl text-xs font-bold transition-all cursor-pointer border border-slate-200 dark:border-slate-700 hover:border-red-500 active:scale-95 ${className}`}
        >
        <span>Logout</span>
        {icon}
        </button>
    );
}