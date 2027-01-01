import { signUpload } from '@/server/cloudinary';
import { adminRoute, fail } from '@/server/route';

// Vercel rejects request bodies over 4.5 MB, so the browser uploads photos
// straight to Cloudinary using this short-lived signature.
export const GET = adminRoute(async () => {
  const upload = signUpload();
  return upload
    ? Response.json(upload)
    : fail(503, 'Image upload is not configured. Add the CLOUDINARY_* variables or use an image URL.');
});
