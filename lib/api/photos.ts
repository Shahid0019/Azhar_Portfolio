import { APIClient } from "./client";

export interface Photo {
  _id?: string;
  name: string;
  imageUrl: string;
  createdAt?: string;
  updatedAt?: string;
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

  /** Sends files straight to Cloudinary, because Vercel rejects bodies over 4.5 MB. */
  private async uploadFiles(files: File[]) {
    const { data } = await this.getClient().get("/photos/sign");

    return Promise.all(
      files.map(async (file) => {
        const form = new FormData();
        Object.entries(data.fields as Record<string, string>).forEach(([key, value]) =>
          form.append(key, value)
        );
        form.append("file", file);

        const response = await fetch(data.url, { method: "POST", body: form });
        const result = await response.json();
        if (!response.ok) {
          throw new Error(result.error?.message || `Upload failed: ${file.name}`);
        }

        return { imageUrl: result.secure_url as string, filename: file.name };
      })
    );
  }

  async createPhoto(photoData: FormData) {
    try {
      const files = photoData.getAll("images") as File[];
      const images = files.length
        ? await this.uploadFiles(files)
        : [{ imageUrl: photoData.get("imageUrl") }];

      const response = await this.getClient().post("/photos", { images });

      return response.data.photos;
    } catch (error: any) {
      throw error.response?.data || error;
    }
  }

  async updatePhoto(id: string, photoData: FormData) {
    try {
      const file = photoData.get("image") as File | null;
      const imageUrl = file
        ? (await this.uploadFiles([file]))[0].imageUrl
        : photoData.get("imageUrl");

      const response = await this.getClient().put(`/photos/${id}`, { imageUrl });

      return response.data.photo;
    } catch (error: any) {
      throw error.response?.data || error;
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