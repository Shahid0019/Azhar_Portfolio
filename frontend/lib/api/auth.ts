import { APIClient } from './client';

export class AuthAPI extends APIClient {
  async login(email: string, password: string) {
    try {
      const response = await this.getClient().post(
        '/auth/login',
        { email, password }
      );

      if (response.data.token) {
        localStorage.setItem(
          'adminToken',
          response.data.token
        );
        this.setAuthHeader(response.data.token);
      }

      return response.data;
    } catch (error: any) {
      throw error.response?.data || error.message;
    }
  }

  async verifyToken() {
    try {
      const response = await this.getClient().get(
        '/auth/verify'
      );

      return response.data;
    } catch (error: any) {
      localStorage.removeItem('adminToken');
      throw error.response?.data || error.message;
    }
  }

  logout() {
    this.clearAuth();
  }
}
