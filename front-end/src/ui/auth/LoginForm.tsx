import { useState } from 'react';
import { useAuthStore } from '../../store/useAuthStore';
import { useNavigate, Link } from 'react-router';

export function LoginForm() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    const result = await login({ username, password });
    
    if (result.success) {
      navigate('/task');
    } else {
      setError(result.error || 'Username atau password salah');
    }
  };

  return (
    <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-[2.5rem] p-10 shadow-xl border border-slate-100 dark:border-slate-800">
      <div className="text-center mb-10">
        <h1 className="text-2xl font-black text-slate-900 dark:text-white">Welcome Back</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm mt-2">Login untuk mengelola tugas Anda</p>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-xs font-bold rounded-xl border border-red-100 dark:border-red-900/30">
          ⚠️ {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-[10px] font-black uppercase text-slate-400 mb-2 ml-1">Username</label>
          <input 
            type="username" required
            className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl px-6 py-4 text-sm dark:text-white focus:ring-2 focus:ring-indigo-500 transition-all"
            placeholder="Johni123"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <div>
          <label className="block text-[10px] font-black uppercase text-slate-400 mb-2 ml-1">Password</label>
          <input 
            type="password" required
            className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl px-6 py-4 text-sm dark:text-white focus:ring-2 focus:ring-indigo-500 transition-all"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-black py-5 rounded-2xl transition-all shadow-lg uppercase tracking-widest text-xs mt-4 cursor-pointer">
          Sign In
        </button>
      </form>

      <p className="text-center mt-8 text-sm text-slate-500">
        Belum punya akun? <Link to="/register" className="text-indigo-600 font-bold hover:underline">Daftar</Link>
      </p>
    </div>
  );
}