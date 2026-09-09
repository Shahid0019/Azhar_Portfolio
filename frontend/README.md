# Cinematographer Portfolio - Frontend

Next.js 16 React frontend for the cinematographer portfolio website.

## Directory Structure

```
frontend/
├── app/                         # Next.js App Router
│   ├── admin/                  # Admin dashboard pages
│   │   ├── dashboard/          # Admin home
│   │   ├── login/              # Admin login page
│   │   ├── categories/         # Category management
│   │   ├── projects/           # Project management
│   │   ├── photos/             # Photo management
│   │   ├── contacts/           # Contact submissions
│   │   └── layout.tsx          # Admin layout wrapper
│   ├── categories/             # Public category pages
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Home page
│   └── globals.css             # Global styles
├── components/                  # React components
│   ├── sections/               # Page sections (hero, about, projects, etc.)
│   │   ├── hero.tsx
│   │   ├── about.tsx
│   │   ├── projects.tsx
│   │   ├── contact.tsx
│   │   ├── footer.tsx
│   │   └── ... (other sections)
│   ├── admin/                  # Admin-specific components
│   │   ├── admin-layout-wrapper.tsx
│   │   └── photo-admin-components.tsx
│   ├── common/                 # Reusable components
│   │   ├── image-slider-3d.tsx
│   │   ├── photo-section.tsx
│   │   ├── category-list.tsx
│   │   └── ... (other reusable components)
│   └── ui/                     # shadcn/ui components
│       ├── button.tsx
│       ├── card.tsx
│       ├── dialog.tsx
│       └── ... (60+ UI components)
├── lib/                         # Utilities and API client
│   ├── api/                    # Modularized API client
│   │   ├── client.ts           # Base Axios client
│   │   ├── auth.ts             # Authentication endpoints
│   │   ├── categories.ts       # Category endpoints
│   │   ├── projects.ts         # Project endpoints
│   │   ├── photos.ts           # Photo endpoints
│   │   ├── contacts.ts         # Contact endpoints
│   │   └── index.ts            # Unified API client export
│   ├── api.ts                  # Legacy compatibility wrapper
│   ├── data.ts                 # Sample/static data
│   └── utils.ts                # Utility functions
├── hooks/                       # Custom React hooks
│   └── use-mobile.ts
├── public/                      # Static assets
│   ├── assets/                 # Images and icons
│   └── ... (favicons, logos)
├── styles/                      # CSS styles
│   └── globals.css
├── next.config.mjs             # Next.js configuration
├── tsconfig.json               # TypeScript configuration
├── components.json             # shadcn/ui configuration
├── tailwind.config.ts          # Tailwind CSS v4 config
├── postcss.config.mjs          # PostCSS configuration
└── package.json                # Frontend dependencies
```

## Getting Started

### Installation

```bash
cd frontend
pnpm install
```

### Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### Development

```bash
pnpm dev
```

Opens at `http://localhost:3000`

### Production Build

```bash
pnpm build
pnpm start
```

### Linting

```bash
pnpm lint
```

## API Client Architecture

The API client has been refactored into modular components for better maintainability:

### Base Client (`lib/api/client.ts`)
- Handles Axios instance creation
- Manages authentication token
- Provides protected methods for child classes

### Modular API Classes

1. **AuthAPI** (`lib/api/auth.ts`)
   - `login(email, password)`
   - `verifyToken()`
   - `logout()`

2. **CategoriesAPI** (`lib/api/categories.ts`)
   - `getCategories()`
   - `getCategoryById(id)`
   - `getCategoryBySlug(slug)`
   - `createCategory(category)`
   - `updateCategory(id, category)`
   - `deleteCategory(id)`

3. **ProjectsAPI** (`lib/api/projects.ts`)
   - `getProjects(categoryId?)`
   - `getProjectById(id)`
   - `getProjectsByCategory(categoryId)`
   - `createProject(projectData)`
   - `updateProject(id, projectData)`
   - `deleteProject(id)`

4. **PhotosAPI** (`lib/api/photos.ts`)
   - `getPhotos()`
   - `createPhoto(photoData)`
   - `updatePhoto(id, photoData)`
   - `deletePhoto(id)`

5. **ContactsAPI** (`lib/api/contacts.ts`)
   - `submitContact(contactData)`
   - `getContactSubmissions(status?)`
   - `getContactById(id)`
   - `updateContactStatus(id, status, notes)`
   - `deleteContact(id)`

### Unified API Client (`lib/api/index.ts`)
```typescript
import { apiClient } from '@/lib/api';

// Access all APIs through unified client
await apiClient.login(email, password);
await apiClient.categories.getCategories();
await apiClient.projects.getProjects();
await apiClient.photos.getPhotos();
await apiClient.contacts.submitContact(data);
```

## Key Features

- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Component Library**: 60+ shadcn/ui components
- **Type Safety**: Full TypeScript support
- **Admin Dashboard**: Complete portfolio management interface
- **Authentication**: JWT-based admin authentication
- **Image Optimization**: Next.js Image component with Cloudinary
- **Animation**: Framer Motion for smooth interactions
- **Dark Mode**: Next-themes integration
- **3D Effects**: React Three Fiber for advanced visualizations

## Technologies

- **Framework**: Next.js 16 with React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **API Client**: Axios
- **Forms**: React Hook Form + Zod validation
- **Animation**: Framer Motion, GSAP
- **HTTP**: Axios with interceptors
- **State Management**: React Context, SWR

## Component Organization

### Sections
Page sections for the public-facing portfolio website:
- Hero section with showcase
- About/bio information
- Projects gallery
- Contact form
- Footer

### Admin Components
Dashboard-specific components for managing content:
- Layout wrapper with navigation
- Photo upload interface
- Category/project editors

### Common Components
Reusable across public and admin:
- Image sliders and galleries
- Photo sections
- Category listings
- Video players

## Development Guidelines

1. **API Calls**: Use the modularized API client from `@/lib/api`
2. **Types**: Define interfaces for data structures
3. **Components**: Keep components focused and single-responsibility
4. **Styling**: Use Tailwind CSS classes, avoid inline styles
5. **Error Handling**: Implement try-catch blocks around API calls

## Authentication Flow

1. User logs in via `/admin/login` page
2. Credentials sent to backend `/api/auth/login`
3. Backend returns JWT token
4. Token stored in localStorage as `adminToken`
5. API client automatically includes token in auth headers
6. Protected routes check authentication status
7. Token verified on backend for admin operations

## Building for Production

```bash
# Build the application
pnpm build

# Test production build locally
pnpm start

# Deploy to Vercel (or other platforms)
vercel deploy
```

## Troubleshooting

### API Connection Issues
- Ensure backend is running on correct port (default: 5000)
- Check `NEXT_PUBLIC_API_URL` environment variable
- Verify CORS settings on backend

### Authentication Errors
- Clear localStorage and log in again
- Check that admin user exists in database
- Verify JWT_SECRET matches between frontend and backend

### Build Issues
- Clear `.next` folder: `rm -rf .next`
- Reinstall dependencies: `rm -rf node_modules && pnpm install`
- Check TypeScript errors: `pnpm exec tsc --noEmit`

## Performance Optimization

- Image optimization with Next.js Image component
- Code splitting and lazy loading
- CSS-in-JS optimization with Tailwind
- API response caching with SWR
- Production build minification

## Support

For issues, check the error console in browser DevTools and backend server logs.



Video converter//
ffmpeg -i "public/videos/Azhar.mp4" -c:v libx264 -preset slow -crf 22 -r 60 -g 1 -keyint_min 1 -pix_fmt yuv420p -movflags +faststart -an "public/videos/Azhar_v2.mp4"