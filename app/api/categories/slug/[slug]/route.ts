import { Category } from '@/server/models';
import { fail, publicRoute } from '@/server/route';

export const GET = publicRoute(async (_req, { slug }) => {
  const data = await Category.findOne({ slug });
  return data ? Response.json({ success: true, data }) : fail(404, 'Category not found');
});
