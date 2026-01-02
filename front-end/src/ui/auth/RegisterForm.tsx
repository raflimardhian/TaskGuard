import { useState } from 'react';
import { useAuthStore } from '../../store/useAuthStore';
import { useNavigate, Link } from 'react-router';

export function RegisterForm() {
  const [formData, setFormData] = useState({username: '', password: '' });
  const [error, setError] = useState('');
  
  const register = useAuthStore((state) => state.register);
  const isLoading = useAuthStore((state) => state.isLoading);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    const result = await register(formData);
    
    if (result.success) {
      alert("Registrasi berhasil! Silakan login.");
      navigate('/login');
    } else {
      setError(result.error || 'Gagal mendaftar');
    }
  };

  return (
    <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-[2.5rem] p-10 shadow-xl border border-slate-100 dark:border-slate-800">
      <h1 className="text-2xl font-black text-slate-900 dark:text-white text-center mb-2">Create Account</h1>
      <p className="text-slate-500 dark:text-slate-400 text-sm text-center mb-8">Daftar untuk mulai produktif</p>

      {error && (
        <div className="mb-6 p-4 bg-red-50 text-red-600 text-xs font-bold rounded-xl border border-red-100">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-[10px] font-black uppercase text-slate-400 mb-2 ml-1">Username</label>
          <input 
            type="username" required
            className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl px-6 py-4 text-sm dark:text-white focus:ring-2 focus:ring-indigo-500"
            onChange={(e) => setFormData({...formData, username: e.target.value})}
          />
        </div>
        <div>
          <label className="block text-[10px] font-black uppercase text-slate-400 mb-2 ml-1">Password</label>
          <input 
            type="password" required
            className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl px-6 py-4 text-sm dark:text-white focus:ring-2 focus:ring-indigo-500"
            onChange={(e) => setFormData({...formData, password: e.target.value})}
          />
        </div>
        <button 
          disabled={isLoading}
          className="w-full bg-slate-900 dark:bg-indigo-600 text-white font-black py-5 rounded-2xl transition-all shadow-lg uppercase tracking-widest text-xs mt-4 disabled:opacity-50 cursor-pointer"
        >
          {isLoading ? 'Processing...' : 'Register Now'}
        </button>
      </form>

      <p className="text-center mt-8 text-sm text-slate-500">
        Sudah punya akun? <Link to="/login" className="text-indigo-600 font-bold hover:underline">Sign In</Link>
      </p>
    </div>
  );
}