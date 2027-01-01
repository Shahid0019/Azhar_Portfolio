import { fail, getAdmin, publicRoute } from '@/server/route';

export const GET = publicRoute(async (req) => {
  const admin = await getAdmin(req);
  return admin ? Response.json({ success: true, admin }) : fail(401, 'Not authorized');
});
