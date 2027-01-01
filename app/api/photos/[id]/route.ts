import { Photo } from '@/server/models';
import { adminRoute, fail } from '@/server/route';

export const PUT = adminRoute(async (req, { id }) => {
  const { imageUrl } = await req.json();
  if (!imageUrl) return fail(400, 'An image is required');

  const photo = await Photo.findByIdAndUpdate(id, { imageUrl }, { returnDocument: 'after' });
  return photo ? Response.json({ success: true, photo }) : fail(404, 'Photo not found');
});

export const DELETE = adminRoute(async (_req, { id }) =>
  (await Photo.findByIdAndDelete(id))
    ? Response.json({ success: true })
    : fail(404, 'Photo not found')
);
