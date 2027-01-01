import { Project } from '@/server/models';
import { publicRoute } from '@/server/route';

export const GET = publicRoute(async (_req, { categoryId }) => {
  const data = await Project.find({ categoryId })
    .select('title description type role cameraUsed thumbnailUrl embedCode order createdAt')
    .sort({ order: 1, createdAt: -1 });
  return Response.json({ success: true, data });
});
