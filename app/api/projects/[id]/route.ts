import { toEmbed } from '@/server/embed';
import { Category, Project } from '@/server/models';
import { adminRoute, fail, publicRoute } from '@/server/route';

export const GET = publicRoute(async (_req, { id }) => {
  const data = await Project.findById(id).populate('categoryId', 'name slug');
  return data ? Response.json({ success: true, data }) : fail(404, 'Project not found');
});

export const PUT = adminRoute(async (req, { id }) => {
  const body = await req.json();

  const project = await Project.findById(id);
  if (!project) return fail(404, 'Project not found');

  if (body.categoryId && body.categoryId !== project.categoryId.toString()) {
    const category = await Category.findById(body.categoryId);
    if (!category) return fail(404, 'Category not found');
    project.categoryId = body.categoryId;
    project.categoryName = category.name;
  }

  if (body.featured === true && (await Project.exists({ featured: true, _id: { $ne: id } }))) {
    return fail(409, 'Another project is already featured');
  }

  // Empty values keep what is stored.
  for (const field of ['title', 'description', 'role', 'type', 'cameraUsed', 'thumbnailUrl']) {
    if (body[field]) project[field] = body[field];
  }
  if (body.embedCode) project.embedCode = toEmbed(body.embedCode);
  if (body.order !== undefined) project.order = body.order;
  if (body.featured !== undefined) project.featured = body.featured;

  await project.save();
  await project.populate('categoryId', 'name slug');

  return Response.json({ success: true, data: project });
});

export const DELETE = adminRoute(async (_req, { id }) =>
  (await Project.findByIdAndDelete(id))
    ? Response.json({ success: true })
    : fail(404, 'Project not found')
);
