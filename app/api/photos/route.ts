import path from 'node:path';
import { Photo } from '@/server/models';
import { adminRoute, fail, publicRoute } from '@/server/route';

// "dal-lake_01.jpg" or a full image URL -> "dal lake 01"
const deriveName = (source: string) =>
  path.parse(source.split('/').pop() || source).name.replace(/[-_]+/g, ' ').trim() || 'Untitled';

export const GET = publicRoute(async () =>
  Response.json({ success: true, photos: await Photo.find().sort({ createdAt: -1 }) })
);

export const POST = adminRoute(async (req) => {
  const { images } = await req.json();
  if (!Array.isArray(images) || !images.length || !images.every((i) => typeof i?.imageUrl === 'string' && i.imageUrl)) {
    return fail(400, 'At least one image file or an image URL is required');
  }

  const photos = await Photo.insertMany(
    images.map(({ imageUrl, filename }) => ({ imageUrl, name: deriveName(filename || imageUrl) }))
  );
  return Response.json({ success: true, photos }, { status: 201 });
});
