import { Category } from '@/server/models';
import { adminRoute, fail, publicRoute } from '@/server/route';

export const GET = publicRoute(async () =>
  Response.json({ success: true, data: await Category.find().sort({ createdAt: -1 }) })
);

export const POST = adminRoute(async (req) => {
  const { name, slug, description, thumbnailUrl, videoId } = await req.json();
  if (!name || !slug || !thumbnailUrl) {
    return fail(400, 'Name, slug and thumbnail are required');
  }

  const data = await Category.create({ name, slug, description, thumbnailUrl, videoId });
  return Response.json({ success: true, data }, { status: 201 });
});
