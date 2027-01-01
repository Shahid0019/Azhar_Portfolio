import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import type { NextRequest } from 'next/server';
import { connectDB } from './db';
import { Admin } from './models';

type Params = Record<string, string>;
type Handler = (req: NextRequest, params: Params) => Promise<Response>;

export const fail = (status: number, message: string) =>
  Response.json({ success: false, message }, { status });

export async function getAdmin(req: NextRequest) {
  const token = req.headers.get('authorization')?.match(/^Bearer (.+)$/)?.[1];
  if (!token) return null;

  try {
    const { id } = jwt.verify(token, process.env.JWT_SECRET!) as { id: string };
    return await Admin.findOne({ _id: id, isActive: true }).select('-password');
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) return null;
    throw error;
  }
}

/** Wraps a route handler with the DB connection and shared error responses. */
export const publicRoute =
  (handler: Handler) =>
  async (req: NextRequest, ctx: { params: Promise<any> }) => {
    try {
      await connectDB();
      return await handler(req, await ctx.params);
    } catch (error: any) {
      if (
        error instanceof mongoose.Error.CastError ||
        error instanceof mongoose.Error.ValidationError ||
        error instanceof SyntaxError // body is not JSON
      ) {
        return fail(400, 'Invalid request data');
      }
      if (error?.code === 11000) return fail(400, 'That name or slug already exists');

      console.error(`[API] ${req.method} ${req.nextUrl.pathname}`, error);
      return fail(500, 'Internal server error');
    }
  };

/** Same as publicRoute, but only for a logged-in admin. */
export const adminRoute = (handler: Handler) =>
  publicRoute(async (req, params) =>
    (await getAdmin(req)) ? handler(req, params) : fail(401, 'Not authorized')
  );
