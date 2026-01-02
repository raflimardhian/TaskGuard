// src/ui/pages/NotFoundPage.tsx
import { useNavigate } from 'react-router';

export function NotFoundPage() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center">
        <h1 className="text-9xl font-bold text-gray-200 dark:text-gray-800">404</h1>
        <div className="absolute">
            <h2 className="text-2xl font-semibold mb-2">Halaman Tidak Ditemukan</h2>
            <p className="text-gray-500 mb-6">Maaf, halaman yang Anda cari tidak ada atau telah dipindahkan.</p>
            <button 
            onClick={() => navigate('/')}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
            Kembali ke Beranda
            </button>
        </div>
        </div>
    );
}