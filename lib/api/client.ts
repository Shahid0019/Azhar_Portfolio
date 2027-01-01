import axios, { AxiosInstance } from 'axios';

const TOKEN_KEY = 'adminToken';

export class APIClient {
  private client: AxiosInstance = axios.create({ baseURL: '/api' });

  constructor() {
    // Read the token on every request: each API module has its own client, and
    // all of them must pick up a login that happens after the page loaded.
    this.client.interceptors.request.use((config) => {
      const token = localStorage.getItem(TOKEN_KEY);
      if (token) config.headers.Authorization = `Bearer ${token}`;
      return config;
    });
  }

  protected getClient(): AxiosInstance {
    return this.client;
  }

  protected setToken(token: string) {
    localStorage.setItem(TOKEN_KEY, token);
  }

  isAuthenticated(): boolean {
    return typeof window !== 'undefined' && !!localStorage.getItem(TOKEN_KEY);
  }

  clearAuth() {
    localStorage.removeItem(TOKEN_KEY);
  }
}
