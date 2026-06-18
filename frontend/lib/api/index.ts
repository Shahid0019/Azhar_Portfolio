import { AuthAPI } from './auth';
import { CategoriesAPI } from './categories';
import { ProjectsAPI } from './projects';
import { ContactsAPI } from './contacts';
import { PhotosAPI } from './photos';

// Unified API Client that combines all API modules
export class UnifiedAPIClient extends AuthAPI {
  public categories: CategoriesAPI;
  public projects: ProjectsAPI;
  public contacts: ContactsAPI;
  public photos: PhotosAPI;

  constructor() {
    super();

    this.categories = new CategoriesAPI();
    this.projects = new ProjectsAPI();
    this.contacts = new ContactsAPI();
    this.photos = new PhotosAPI();
  }
}

// Backward compatible singleton instance
export const apiClient = new UnifiedAPIClient();

// Export individual API classes for targeted imports
export { AuthAPI, CategoriesAPI, ProjectsAPI, ContactsAPI, PhotosAPI };

// Export types
export type { Category } from './categories';
export type { Project } from './projects';
export type { Photo } from './photos';
export type { Contact } from './contacts';
