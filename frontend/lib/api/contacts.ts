import { APIClient } from './client';

export interface Contact {
  _id?: string;
  name: string;
  email: string;
  phone?: string;
  message: string;
  status?: string;
  adminNotes?: string;
  [key: string]: any;
}

export class ContactsAPI extends APIClient {
  async submitContact(contactData: Omit<Contact, '_id'>) {
    try {
      const response = await this.getClient().post(
        '/contacts',
        contactData
      );

      return response.data.data;
    } catch (error: any) {
      throw error.response?.data || error.message;
    }
  }

  async getContactSubmissions(status?: string) {
    try {
      const params = status ? { status } : {};

      const response = await this.getClient().get(
        '/contacts',
        { params }
      );

      return response.data.data;
    } catch (error: any) {
      throw error.response?.data || error.message;
    }
  }

  async getContactById(id: string) {
    try {
      const response = await this.getClient().get(
        `/contacts/${id}`
      );

      return response.data.data;
    } catch (error: any) {
      throw error.response?.data || error.message;
    }
  }

  async updateContactStatus(
    id: string,
    status: string,
    adminNotes: string = ''
  ) {
    try {
      const response = await this.getClient().put(
        `/contacts/${id}`,
        { status, adminNotes }
      );

      return response.data.data;
    } catch (error: any) {
      throw error.response?.data || error.message;
    }
  }

  async deleteContact(id: string) {
    try {
      await this.getClient().delete(`/contacts/${id}`);

      return { success: true };
    } catch (error: any) {
      throw error.response?.data || error.message;
    }
  }
}
