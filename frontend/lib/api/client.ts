import axios, { AxiosInstance } from 'axios';

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  'http://localhost:5000/api';

export class APIClient {
  private client: AxiosInstance;
  private token: string | null = null;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (typeof window !== 'undefined') {
      this.token = localStorage.getItem('adminToken');

      if (this.token) {
        this.setAuthHeader(this.token);
      }
    }
  }

  protected setAuthHeader(token: string) {
    this.client.defaults.headers.common[
      'Authorization'
    ] = `Bearer ${token}`;

    this.token = token;
  }

  protected getClient(): AxiosInstance {
    return this.client;
  }

  protected getToken(): string | null {
    return this.token;
  }

  isAuthenticated(): boolean {
    return !!this.token;
  }

  clearAuth() {
    localStorage.removeItem('adminToken');
    this.token = null;
    delete this.client.defaults.headers.common[
      'Authorization'
    ];
  }
}
