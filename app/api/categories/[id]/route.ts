import { Category } from '@/server/models';
import { adminRoute, fail, publicRoute } from '@/server/route';

export const GET = publicRoute(async (_req, { id }) => {
  const data = await Category.findById(id);
  return data ? Response.json({ success: true, data }) : fail(404, 'Category not found');
});

export const PUT = adminRoute(async (req, { id }) => {
  const { name, slug, description, thumbnailUrl, videoId } = await req.json();
  const data = await Category.findByIdAndUpdate(
    id,
    { name, slug, description, thumbnailUrl, videoId },
    { returnDocument: 'after', runValidators: true }
  );
  return data ? Response.json({ success: true, data }) : fail(404, 'Category not found');
});

export const DELETE = adminRoute(async (_req, { id }) =>
  (await Category.findByIdAndDelete(id))
    ? Response.json({ success: true })
    : fail(404, 'Category not found')
);
