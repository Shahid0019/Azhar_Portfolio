import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { Admin } from '@/server/models';
import { fail, publicRoute } from '@/server/route';

export const POST = publicRoute(async (req) => {
  const { email, password } = await req.json();

  // Must be strings: an object here would reach MongoDB as a query operator.
  if (typeof email !== 'string' || typeof password !== 'string' || !email || !password) {
    return fail(400, 'Email and password are required');
  }

  const admin = await Admin.findOne({ email: email.trim().toLowerCase(), isActive: true });
  if (!admin || !(await bcrypt.compare(password, admin.password))) {
    return fail(401, 'Invalid credentials');
  }

  const token = jwt.sign({ id: admin._id, email: admin.email }, process.env.JWT_SECRET!, {
    expiresIn: '7d',
  });

  return Response.json({
    success: true,
    token,
    admin: { id: admin._id, email: admin.email, name: admin.name },
  });
});
