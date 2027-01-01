import { APIClient } from './client';

export interface Category {
  _id?: string;
  name: string;
  slug: string;
  description?: string;
  thumbnailUrl?: string;
  videoId?: string;
}

export class CategoriesAPI extends APIClient {
  async getCategories() {
    try {
      const response = await this.getClient().get(
        '/categories'
      );

      return response.data.data;
    } catch (error: any) {
      throw error.response?.data || error.message;
    }
  }

  async getCategoryById(id: string) {
    try {
      const response = await this.getClient().get(
        `/categories/${id}`
      );

      return response.data.data;
    } catch (error: any) {
      throw error.response?.data || error.message;
    }
  }

  async getCategoryBySlug(slug: string) {
    try {
      const response = await this.getClient().get(
        `/categories/slug/${slug}`
      );

      return response.data.data;
    } catch (error: any) {
      throw error.response?.data || error.message;
    }
  }

  async createCategory(category: Category) {
    try {
      const response = await this.getClient().post(
        '/categories',
        category
      );

      return response.data.data;
    } catch (error: any) {
      throw error.response?.data || error.message;
    }
  }

  async updateCategory(id: string, category: Category) {
    try {
      const response = await this.getClient().put(
        `/categories/${id}`,
        category
      );

      return response.data.data;
    } catch (error: any) {
      throw error.response?.data || error.message;
    }
  }

  async deleteCategory(id: string) {
    try {
      await this.getClient().delete(`/categories/${id}`);

      return { success: true };
    } catch (error: any) {
      throw error.response?.data || error.message;
    }
  }
}
