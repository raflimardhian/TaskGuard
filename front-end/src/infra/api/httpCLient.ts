import Cookies from 'js-cookie';

const BASE_URL = import.meta.env.VITE_API_URL;

export const httpClient = {
  getHeaders() {
    const token = Cookies.get('token');
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    return headers;
  },

  async get(url: string) {
    return await fetch(`${BASE_URL}${url}`, {
      method: 'GET',
      headers: this.getHeaders(),
      credentials: 'include', 
      cache: 'no-store'
    });
  },

  async post(path: string, body: any  = {}) {
    return await fetch(`${BASE_URL}${path}`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: body ? JSON.stringify(body) : undefined,
    });
  },

  async put(path: string, body: any  = {}) {
    return await fetch(`${BASE_URL}${path}`, {
      method: 'PUT', 
      headers: this.getHeaders(),
      body: body ? JSON.stringify(body) : undefined,
      credentials: 'include',
    });
  },

  async delete(path: string) {
    return await fetch(`${BASE_URL}${path}`, {
      method: 'DELETE',
      headers: this.getHeaders(),
      credentials: 'include',
    });
  }
};