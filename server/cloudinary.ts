import { createHash } from 'node:crypto';

const FOLDER = 'photos';

/** Signed form fields for a direct upload, or null when Cloudinary is not configured. */
export function signUpload(publicId?: string) {
  const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = process.env;
  if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) return null;

  // Cloudinary signs the parameters in alphabetical order.
  const params: Record<string, string> = {
    allowed_formats: 'jpg,jpeg,png,webp',
    folder: FOLDER,
    ...(publicId && { public_id: publicId }),
    timestamp: String(Math.floor(Date.now() / 1000)),
  };
  const toSign = Object.entries(params).map(([key, value]) => `${key}=${value}`).join('&');
  const signature = createHash('sha1').update(toSign + CLOUDINARY_API_SECRET).digest('hex');

  return {
    url: `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
    fields: { ...params, api_key: CLOUDINARY_API_KEY, signature } as Record<string, string>,
  };
}
