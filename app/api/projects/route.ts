import { toEmbed } from '@/server/embed';
import { Category, Project } from '@/server/models';
import { adminRoute, fail, publicRoute } from '@/server/route';

export const GET = publicRoute(async (req) => {
  const categoryId = req.nextUrl.searchParams.get('categoryId');
  const data = await Project.find(categoryId ? { categoryId } : {})
    .populate('categoryId', 'name slug')
    .sort({ order: 1, createdAt: -1 });
  return Response.json({ success: true, data });
});

export const POST = adminRoute(async (req) => {
  const {
    title, description, categoryId, role, type, cameraUsed, thumbnailUrl, embedCode, order, featured,
  } = await req.json();

  if (!title || !description || !categoryId || !embedCode) {
    return fail(400, 'Title, description, categoryId, and embedCode are required');
  }

  const category = await Category.findById(categoryId);
  if (!category) return fail(404, 'Category not found');

  if (featured === true && (await Project.exists({ featured: true }))) {
    return fail(409, 'Only one featured project is allowed');
  }

  const project = await Project.create({
    title,
    description: description.trim(),
    categoryId,
    categoryName: category.name,
    role,
    type,
    cameraUsed,
    thumbnailUrl: thumbnailUrl || undefined, // empty form field falls back to the default image
    embedCode: toEmbed(embedCode),
    featured: featured || false,
    order: order || 0,
  });
  await project.populate('categoryId', 'name slug');

  return Response.json({ success: true, data: project }, { status: 201 });
});
