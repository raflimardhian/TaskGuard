import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';

export function TaskFormPage() {
    const { id } = useParams(); // Mengambil ID jika dalam mode edit
    const navigate = useNavigate();
    const isEditMode = Boolean(id);

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        dueDate: '',
        isCompleted: false,
        userId: ''
    });

  // Contoh logic fetch data jika Edit Mode (sesuaikan dengan API Anda)
    useEffect(() => {
        if (isEditMode) {
        // fetchTaskById(id).then(data => setFormData(...))
            console.log("Fetching task data for ID:", id);
        }
    }, [id, isEditMode]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        // Data yang dikirim sesuai dengan req.body backend Anda
        const payload = {
            ...formData,
            userId: Number(formData.userId), // Mengikuti req.body: connect id: Number(task.userId)
            isCompleted: formData.isCompleted
        };

        if (isEditMode) {
            console.log("Mengirim Update ke Backend:", id, payload);
        } else {
            console.log("Mengirim Create ke Backend:", payload);
        }
        
        navigate('/admin'); // Kembali ke dashboard setelah sukses
    };

    return (
        <div className="min-h-screen bg-[#f8fafc] dark:bg-slate-950 p-8 transition-colors duration-300">
            <div className="max-w-2xl mx-auto">
                {/* Tombol Kembali */}
                <button 
                    onClick={() => navigate(-1)}
                    className="mb-8 flex items-center gap-2 text-slate-500 hover:text-indigo-600 font-bold text-sm transition-colors cursor-pointer"
                > ← Kembali ke Dashboard </button>

                <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-10 border border-slate-100 dark:border-slate-800 shadow-sm">
                <header className="mb-10">
                    <h1 className="text-2xl font-black text-slate-800 dark:text-white">
                    {isEditMode ? 'Edit Tugas' : 'Buat Tugas Baru'}
                    </h1>
                    <p className="text-slate-400 font-medium text-sm mt-1">
                    Silakan isi detail tugas sesuai dengan kebutuhan sistem.
                    </p>
                </header>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-4">
                    <div>
                        <label className="block text-[10px] font-black uppercase text-slate-400 mb-2 ml-1">Judul Tugas</label>
                        <input
                        required
                        type="text"
                        placeholder="Contoh: Perbaikan Inventaris"
                        className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl px-6 py-4 text-sm focus:ring-2 focus:ring-indigo-500 dark:text-white transition-all"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        />
                    </div>

                    <div>
                        <label className="block text-[10px] font-black uppercase text-slate-400 mb-2 ml-1">Deskripsi</label>
                        <textarea
                        placeholder="Jelaskan detail tugas di sini..."
                        className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl px-6 py-4 text-sm focus:ring-2 focus:ring-indigo-500 dark:text-white h-32 transition-all"
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                        <label className="block text-[10px] font-black uppercase text-slate-400 mb-2 ml-1">Tenggat Waktu</label>
                        <input
                            required
                            type="datetime-local"
                            className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl px-6 py-4 text-sm focus:ring-2 focus:ring-indigo-500 dark:text-white transition-all"
                            value={formData.dueDate}
                            onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                        />
                        </div>

                        {!isEditMode && (
                        <div>
                            <label className="block text-[10px] font-black uppercase text-slate-400 mb-2 ml-1">ID Pengguna (Author)</label>
                            <input
                            required
                            type="number"
                            placeholder="Masukkan User ID"
                            className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl px-6 py-4 text-sm focus:ring-2 focus:ring-indigo-500 dark:text-white transition-all"
                            value={formData.userId}
                            onChange={(e) => setFormData({ ...formData, userId: e.target.value })}
                            />
                        </div>
                        )}
                    </div>

                    <div className="flex items-center gap-4 p-5 bg-slate-50 dark:bg-slate-800/50 rounded-2xl">
                        <input
                        type="checkbox"
                        id="isCompleted"
                        className="w-6 h-6 rounded-lg border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer transition-all"
                        checked={formData.isCompleted}
                        onChange={(e) => setFormData({ ...formData, isCompleted: e.target.checked })}
                        />
                        <label htmlFor="isCompleted" className="text-sm font-bold text-slate-700 dark:text-slate-200 cursor-pointer">
                        Tandai sebagai Selesai
                        </label>
                    </div>
                    </div>

                    <button
                    type="submit"
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-black py-5 rounded-2xl shadow-xl shadow-indigo-200 dark:shadow-none transition-all uppercase tracking-widest text-xs mt-4"
                    >
                    {isEditMode ? 'Simpan Perubahan' : 'Terbitkan Tugas'}
                    </button>
                </form>
                </div>
            </div>
        </div>
    );
}