import { APIClient } from "./client";

export interface Photo {
  _id?: string;
  projectId: string;
  url: string;
  publicId?: string;
  caption?: string;
  order?: number;
  [key: string]: any;
}

export class PhotosAPI extends APIClient {
  async getPhotos() {
    try {
      const response = await this.getClient().get("/photos");

      return response.data.photos;
    } catch (error: any) {
      throw error.response?.data || error.message;
    }
  }

  async createPhoto(photoData: Photo | FormData) {
    try {
      const config =
        photoData instanceof FormData
          ? {
              headers: {
                "Content-Type": "multipart/form-data",
              },
            }
          : undefined;

      const response = await this.getClient().post(
        "/photos",
        photoData,
        config
      );

      return response.data.photo;
    } catch (error: any) {
      throw error.response?.data || error.message;
    }
  }

  async updatePhoto(id: string, photoData: Photo | FormData) {
    try {
      const config =
        photoData instanceof FormData
          ? {
              headers: {
                "Content-Type": "multipart/form-data",
              },
            }
          : undefined;

      const response = await this.getClient().put(
        `/photos/${id}`,
        photoData,
        config
      );

      return response.data.photo;
    } catch (error: any) {
      throw error.response?.data || error.message;
    }
  }

  async deletePhoto(id: string) {
    try {
      const response = await this.getClient().delete(
        `/photos/${id}`
      );

      return response.data;
    } catch (error: any) {
      throw error.response?.data || error.message;
    }
  }
}

export const photosAPI = new PhotosAPI();