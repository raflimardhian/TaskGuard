import { httpClient } from '../api/httpCLient';

export const authApi = {
    async login(credentials: any) {
        const response = await httpClient.post('/auth/login', credentials);
        const result = await response.json();
        if (!response.ok) throw new Error(result.message || 'Login Gagal');
        return result.data;
    },

    async register(userData: any) {
        const response = await httpClient.post('/auth/register', userData);
        const result = await response.json();
        if (!response.ok) throw new Error(result.message || 'Registrasi Gagal');
        return result;
    },

    async logout() {
        return await httpClient.post('/auth/logout', {});
    },

    async checkSession() {
        const response = await httpClient.get('/auth/check');
        if (!response.ok) throw new Error('Session expired');
        return await response.json();
    }
};