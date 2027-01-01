import { APIClient } from './client';

export interface Project {
  _id?: string;
  categoryId: string;
  title: string;
  description?: string;
  coverImage?: string;
  [key: string]: any;
}

export class ProjectsAPI extends APIClient {
  async getProjects(categoryId?: string) {
    try {
      if (categoryId) {
        const response = await this.getClient().get(
          `/projects/getByCategory/${categoryId}`
        );

        return response.data.data;
      }

      const response = await this.getClient().get(
        '/projects'
      );

      return response.data.data;
    } catch (error: any) {
      throw error.response?.data || error.message;
    }
  }

  async getProjectById(id: string) {
    try {
      const response = await this.getClient().get(
        `/projects/${id}`
      );

      return response.data.data;
    } catch (error: any) {
      throw error.response?.data || error.message;
    }
  }

  async getProjectsByCategory(categoryId: string) {
    try {
      const response = await this.getClient().get(
        `/projects/getByCategory/${categoryId}`
      );

      return response.data.data;
    } catch (error: any) {
      throw error.response?.data || error.message;
    }
  }

  async createProject(projectData: Project) {
    try {
      const response = await this.getClient().post(
        '/projects',
        projectData
      );

      return response.data.data;
    } catch (error: any) {
      throw error.response?.data || error.message;
    }
  }

  async updateProject(id: string, projectData: Project) {
    try {
      const response = await this.getClient().put(
        `/projects/${id}`,
        projectData
      );

      return response.data.data;
    } catch (error: any) {
      throw error.response?.data || error.message;
    }
  }

  async deleteProject(id: string) {
    try {
      await this.getClient().delete(`/projects/${id}`);

      return { success: true };
    } catch (error: any) {
      throw error.response?.data || error.message;
    }
  }
}
