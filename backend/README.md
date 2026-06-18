# Cinematographer Portfolio Backend

A robust Node.js/Express backend for managing cinematographer portfolio content, projects, categories, and client inquiries.

## Setup Instructions

### Prerequisites
- Node.js 16+ and pnpm
- MongoDB Atlas account (or local MongoDB)

### Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
pnpm install
```

3. Create a `.env` file with your configuration:
```env
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secret_key_for_jwt_tokens
ADMIN_EMAIL=admin@cinematographer.com
ADMIN_PASSWORD=admin123
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

### Initial Setup - Seed Database

Run the seed script to create the admin user and default categories:

```bash
node src/config/seed.js
```

This will create:
- Default admin user with credentials from .env
- 8 default project categories (Commercials, Music Videos, etc.)

### Running the Server

Development mode (with auto-reload):
```bash
pnpm dev
```

Production mode:
```bash
pnpm start
```

The server will run on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/login` - Admin login
- `GET /api/auth/verify` - Verify token (requires auth)

### Categories (CRUD)
- `GET /api/categories` - Get all categories (public)
- `POST /api/categories` - Create category (admin only)
- `PUT /api/categories/:id` - Update category (admin only)
- `DELETE /api/categories/:id` - Delete category (admin only)

### Projects (CRUD)
- `GET /api/projects` - Get all projects (public)
- `GET /api/projects?categoryId=id` - Filter by category (public)
- `POST /api/projects` - Create project (admin only)
- `PUT /api/projects/:id` - Update project (admin only)
- `DELETE /api/projects/:id` - Delete project (admin only)

### Contact Submissions
- `POST /api/contacts` - Submit contact form (public)
- `GET /api/contacts` - Get all submissions (admin only)
- `GET /api/contacts?status=pending` - Filter by status (admin only)
- `PUT /api/contacts/:id` - Update submission status (admin only)
- `DELETE /api/contacts/:id` - Delete submission (admin only)

## Database Models

### Admin
```javascript
{
  email: String (unique),
  password: String (hashed),
  name: String,
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Category
```javascript
{
  name: String (unique),
  slug: String (unique, lowercase),
  description: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Project
```javascript
{
  title: String,
  description: String,
  categoryId: ObjectId (ref: Category),
  categoryName: String,
  role: String,
  cameraUsed: String,
  youtubeUrl: String,
  thumbnailUrl: String,
  order: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### ContactSubmission
```javascript
{
  name: String,
  email: String,
  projectType: String,
  budget: String,
  timeline: String,
  message: String,
  status: String (pending|reviewed|responded),
  adminNotes: String,
  createdAt: Date,
  updatedAt: Date
}
```

## Authentication

The backend uses JWT (JSON Web Tokens) for admin authentication:

1. Admin logs in with email/password
2. Server returns JWT token (7-day expiration)
3. Token is stored in browser localStorage
4. All admin requests include `Authorization: Bearer {token}` header
5. Middleware verifies token before allowing admin operations

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| MONGODB_URI | MongoDB Atlas connection string | mongodb+srv://user:pass@cluster.mongodb.net/db |
| JWT_SECRET | Secret key for JWT signing | your-secret-key |
| ADMIN_EMAIL | Default admin email | admin@cinematographer.com |
| ADMIN_PASSWORD | Default admin password | admin123 |
| PORT | Server port | 5000 |
| NODE_ENV | Environment | development |
| CORS_ORIGIN | Frontend URL for CORS | http://localhost:3000 |

## Connecting to Frontend

The frontend API client (`lib/api.ts`) handles all communication with this backend.

The frontend expects the backend to be running at the URL specified in:
- `NEXT_PUBLIC_API_URL` environment variable
- Or defaults to `http://localhost:5000/api`

## Error Handling

All endpoints return JSON responses with:
- `success`: Boolean indicating operation success
- `data`: Response data (on success)
- `message`: Human-readable message (on error)

Example error response:
```json
{
  "success": false,
  "message": "Invalid credentials"
}
```

## Security Notes

- Passwords are hashed using bcryptjs
- JWT tokens expire after 7 days
- All admin operations require valid JWT token
- RLS policies prevent unauthorized access via API
- Environment variables should never be committed to version control

## Troubleshooting

### MongoDB Connection Error
- Verify MONGODB_URI is correct
- Check MongoDB Atlas IP whitelist includes your IP
- Ensure database user has correct credentials

### CORS Errors
- Verify CORS_ORIGIN matches your frontend URL
- Check that frontend is making requests to correct backend URL

### Token Expiration
- Tokens expire after 7 days
- Users need to log in again after expiration
- Update JWT_SECRET to invalidate all existing tokens

## Support

For issues or questions, check the error logs and verify all environment variables are correctly configured.
