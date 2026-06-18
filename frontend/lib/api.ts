/**
 * Legacy API module - kept for backward compatibility
 * 
 * The API client has been refactored into modular components:
 * - client.ts: Base Axios client setup
 * - auth.ts: Authentication endpoints
 * - categories.ts: Category management
 * - projects.ts: Project management
 * - contacts.ts: Contact form handling
 * - photos.ts: Photo management
 * - index.ts: Unified client that combines all modules
 * 
 * To import the new modular structure:
 * import { apiClient } from '@/lib/api';
 */

export { apiClient } from './api/index';
