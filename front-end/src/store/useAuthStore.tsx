import type { User } from '../domain/auth/auth.types';
import { create } from 'zustand';
import { authApi } from '../infra/auth/auth.api';
import Cookies from 'js-cookie'; 
interface AuthState {
    user: User | null;
    isLoading: boolean;
    login: (credentials: { username: string; password: string }) => Promise<{ success: boolean; error?: string }>;
    register: (data: any) => Promise<{ success: boolean; error?: string }>;
    logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    isLoading: false,

    login: async (credentials) => {
        set({ isLoading: true });
        try {
            const data = await authApi.login(credentials);
            
            if (data.token) {
                Cookies.remove('token');
                
                Cookies.set('token', data.token, {
                    maxAge: 60,
                });
            }
            localStorage.setItem('user_data', JSON.stringify(data.user));
            
            set({ user: data.user, isLoading: false });
            return { success: true };
        } catch (err: any) {
            set({ isLoading: false });
            return { success: false, error: err.message };
        }
    },

    register: async (userData) => {
        set({ isLoading: true });
        try {
        await authApi.register(userData);
        set({ isLoading: false });
        return { success: true };
        } catch (err: any) {
        set({ isLoading: false });
        return { success: false, error: err.message };
        }
    },

    logout: () => {
        Cookies.remove('token'); 
        localStorage.removeItem('user_data');
        set({ user: null });
        window.location.href = '/login';
    }
}));