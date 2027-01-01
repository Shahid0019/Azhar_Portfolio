import { ContactSubmission } from '@/server/models';
import { adminRoute, fail } from '@/server/route';

export const GET = adminRoute(async (_req, { id }) => {
  const data = await ContactSubmission.findById(id);
  return data ? Response.json({ success: true, data }) : fail(404, 'Submission not found');
});

export const PUT = adminRoute(async (req, { id }) => {
  const { status, adminNotes } = await req.json();
  if (!['pending', 'reviewed', 'responded'].includes(status)) {
    return fail(400, 'Valid status is required (pending, reviewed, responded)');
  }

  const data = await ContactSubmission.findByIdAndUpdate(
    id,
    { status, adminNotes: adminNotes || undefined },
    { returnDocument: 'after', runValidators: true }
  );
  return data ? Response.json({ success: true, data }) : fail(404, 'Submission not found');
});

export const DELETE = adminRoute(async (_req, { id }) =>
  (await ContactSubmission.findByIdAndDelete(id))
    ? Response.json({ success: true })
    : fail(404, 'Submission not found')
);
