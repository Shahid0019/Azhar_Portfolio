// Creates the admin login and the starter portfolio. Only adds what is missing,
// so it never overwrites edits made in the admin panel.
import { openAsBlob } from 'node:fs';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { signUpload } from '../server/cloudinary.ts';
import { connectDB } from '../server/db.ts';
import { toEmbed } from '../server/embed.ts';
import { Admin, Category, Photo, Project } from '../server/models.ts';
import { categories, films, photos } from './seed-data.ts';

const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
if (!ADMIN_EMAIL || !ADMIN_PASSWORD || ADMIN_PASSWORD.length < 10) {
  throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD (10 characters or more) in .env.local');
}

await connectDB();
console.log(`Database: ${mongoose.connection.name}`);

const added = { admin: 0, categories: 0, projects: 0, photos: 0 };
// Lists show the newest first, so earlier items get later dates.
const now = Date.now();
const dateFor = (index: number) => new Date(now - index * 1000);

// Uploads a still from public/work to Cloudinary once and returns its URL.
// Without Cloudinary keys the site serves the local file instead.
const uploads = new Map<string, Promise<string>>();
function imageUrl(name: string) {
  if (!uploads.has(name)) uploads.set(name, upload(name));
  return uploads.get(name)!;
}
async function upload(name: string) {
  const target = signUpload(name);
  if (!target) return `/work/${name}.jpg`;

  const form = new FormData();
  Object.entries(target.fields).forEach(([key, value]) => form.append(key, value));
  form.append('file', await openAsBlob(`public/work/${name}.jpg`), `${name}.jpg`);

  const response = await fetch(target.url, { method: 'POST', body: form });
  const result = await response.json();
  if (!response.ok) throw new Error(`Cloudinary: ${result.error?.message}`);
  return result.secure_url as string;
}

const email = ADMIN_EMAIL.trim().toLowerCase();
if (!(await Admin.exists({ email }))) {
  await Admin.create({ email, password: await bcrypt.hash(ADMIN_PASSWORD, 10) });
  added.admin++;
}

for (const [i, category] of categories.entries()) {
  if (await Category.exists({ $or: [{ slug: category.slug }, { name: category.name }] })) continue;
  await Category.create({
    ...category,
    thumbnailUrl: await imageUrl(category.thumbnailUrl),
    createdAt: dateFor(i),
  });
  added.categories++;
}

const hasFeatured = await Project.exists({ featured: true });
for (const [i, film] of films.entries()) {
  const embedCode = toEmbed(`https://youtu.be/${film.youtubeId}`);
  if (await Project.exists({ embedCode })) continue;

  const { slug, name } = categories.find((c) => c.slug === film.category)!;
  const category = await Category.findOne({ $or: [{ slug }, { name }] });
  await Project.create({
    title: film.title,
    description: film.description,
    categoryId: category._id,
    categoryName: category.name,
    type: film.type,
    embedCode,
    thumbnailUrl: await imageUrl(film.image),
    featured: !!film.featured && !hasFeatured,
    order: i + 1,
    createdAt: dateFor(i),
  });
  added.projects++;
}

for (const [i, [name, image]] of photos.entries()) {
  if (await Photo.exists({ name })) continue;
  await Photo.create({ name, imageUrl: await imageUrl(image), createdAt: dateFor(i) });
  added.photos++;
}

console.log('Added:', added);
await mongoose.disconnect();
