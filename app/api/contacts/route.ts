import { sendContactEmails } from '@/server/emails';
import { ContactSubmission } from '@/server/models';
import { adminRoute, fail, publicRoute } from '@/server/route';

export const POST = publicRoute(async (req) => {
  const { name, email, number, projectType, message } = await req.json();
  if (!name || !email || !number || !projectType || !message) {
    return fail(400, 'All fields are required');
  }

  const data = await ContactSubmission.create({ name, email, number, projectType, message });

  // The inquiry is already saved, so a mail problem must not fail the request.
  try {
    await sendContactEmails(data);
  } catch (error) {
    console.error('[API] Contact email failed', error);
  }

  return Response.json({ success: true, data }, { status: 201 });
});

export const GET = adminRoute(async (req) => {
  const status = req.nextUrl.searchParams.get('status');
  const data = await ContactSubmission.find(status ? { status } : {}).sort({ createdAt: -1 });
  return Response.json({ success: true, data, count: data.length });
});
