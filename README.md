# Azhar Ahmad: Portfolio

One Next.js app: the public site, the admin panel and the API.

```
app/(public)     public pages
app/(admin)      admin panel (/admin/login)
app/api          API routes (replaces the old Express backend)
server/          database, models, login check, emails
components/      UI
lib/api/         browser client for app/api
scripts/         starter content (npm run seed)
public/work/     stills used by the starter content
```

## Run locally

Needs Node 22.7 or newer.

1. `npm install`
2. Copy `.env.example` to `.env.local` and fill in `MONGODB_URI`, `JWT_SECRET`, `ADMIN_EMAIL` and `ADMIN_PASSWORD`.
3. `npm run seed` creates the admin login and the starter portfolio. With the `CLOUDINARY_*` values set, it also uploads the images to Cloudinary.
4. `npm run dev`, then open http://localhost:3000

Run the seed once. It never changes existing items, but it does bring back starter items you have deleted.

## Deploy to Vercel

1. In MongoDB Atlas, open **Network Access** and allow `0.0.0.0/0`. Vercel has no fixed IP address.
2. Run `npm run seed` on your computer with the Atlas `MONGODB_URI` in `.env.local`. This fills the live database.
3. Import the repository in Vercel. Leave **Root Directory** empty; Vercel detects Next.js.
4. Under **Environment Variables** add `MONGODB_URI` and `JWT_SECRET`. Add the `CLOUDINARY_*` values for photo uploads, and `RESEND_API_KEY` and `CONTACT_EMAIL` for inquiry emails. Do not add `ADMIN_PASSWORD`; only the seed uses it.
5. Deploy, then sign in at `/admin/login`.

Without GitHub, run `npx vercel --prod` in this folder instead of step 3.

## Add Instagram work

In Instagram, open a public reel or post and choose **Share > Copy link**. In the admin panel go to **Projects > Add Project** and paste the link into **Video Link or Embed Code**. Add a thumbnail URL too, because Instagram does not provide one.
