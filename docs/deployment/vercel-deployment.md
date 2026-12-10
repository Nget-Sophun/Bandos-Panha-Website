# Vercel Deployment Guide (`www.bandospanha.com`)

This guide covers deploying the Bandos Panha School Website to **Vercel** with:
- **Hosting:** Vercel (`sin1` / Singapore region, matching Neon `ap-southeast-1`)
- **Database:** Neon PostgreSQL (`bandospanha`)
- **Media Storage:** Cloudinary (`bandospanha`)
- **Domain:** `https://www.bandospanha.com` (with `bandospanha.com` redirecting to `www.bandospanha.com`)

## 1. Push Code to GitHub

Commit and push your branch (or merge it into `main`) to `https://github.com/Nget-Sophun/Bandos-Panha-Website`.

## 2. Import Project in Vercel

1. Go to [vercel.com/new](https://vercel.com/new) and import `Nget-Sophun/Bandos-Panha-Website`.
2. Keep the detected **Next.js** framework settings:
   - **Install Command:** `npm install` (runs `postinstall` -> `prisma generate`)
   - **Build Command:** `npm run build` (runs `prisma generate && next build --turbopack`)
   - **Output Directory:** `.next` (default)
3. Region and function timeout settings are already configured in `vercel.json` (`regions: ["sin1"]`, `maxDuration: 30` for media routes).

## 3. Configure Environment Variables in Vercel

In **Project Settings → Environment Variables**, add the following for **Production** (and Preview if desired):

| Variable | Value |
| :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | `https://www.bandospanha.com` |
| `DATABASE_URL` | Your Neon **pooled** (`-pooler`) PostgreSQL connection string (`?sslmode=require&channel_binding=require`) |
| `DIRECT_DATABASE_URL` | Your Neon **direct** (non-pooler) PostgreSQL connection string (`?sslmode=require&channel_binding=require`) |
| `AUTH_SECRET` | A strong random secret (`openssl rand -base64 48` — **do not** use the local placeholder) |
| `ADMIN_SESSION_TTL_HOURS` | `8` |
| `UPLOAD_STORAGE` | `cloudinary` |
| `CLOUDINARY_URL` | `cloudinary://<API_KEY>:<API_SECRET>@<CLOUD_NAME>` |
| `CLOUDINARY_FOLDER` | *(leave empty or set a folder prefix)* |

> **Important:** Generate a brand-new strong `AUTH_SECRET` for Vercel Production rather than reusing `"replace-with-a-long-random-secret"`.

## 4. Connect Custom Domain (`bandospanha.com` & `www.bandospanha.com`)

1. In Vercel, open **Project Settings → Domains**.
2. Add **`www.bandospanha.com`** as the **Primary** domain.
3. Add **`bandospanha.com`** and set it to **Redirect to `www.bandospanha.com`** (Vercel handles both `http://` → `https://` and apex → `www` redirects automatically with free SSL).
4. In **Namecheap** (**Domain List → Manage `bandospanha.com`**):
   - Under **Domain → Nameservers**, ensure **Namecheap BasicDNS** is selected.
   - Open **Advanced DNS** and **delete** any default Namecheap `URL Redirect Record` or `parkingpage.namecheap.com` `CNAME` records for `@` or `www`.
   - Add these records (using the exact values shown in Vercel's Domains screen):
     - **A Record** — Host: `@`, Value: `76.76.21.21` *(or the exact IP Vercel shows)*, TTL: `Automatic`
     - **CNAME Record** — Host: `www`, Value: `cname.vercel-dns.com` *(or the exact CNAME target Vercel shows)*, TTL: `Automatic`
   - *(Note: If you also use custom email on `bandospanha.com`, keep your existing `MX` and `TXT` records untouched.)*
5. Wait for DNS propagation and SSL issuance in Vercel (usually a few minutes).

## 5. Production Notes

- **HTTPS:** Always use `https://www.bandospanha.com` in `NEXT_PUBLIC_SITE_URL`. Visitors opening `http://www.bandospanha.com/` or `http://bandospanha.com/` are automatically upgraded to `https://www.bandospanha.com/`.
- **Admin Login Cookies:** Admin session cookies are marked `Secure` in production, so `/admin/login` requires HTTPS (automatically provided by Vercel).
- **Upload Size on Vercel:** Vercel Serverless Functions enforce a **4.5 MB** request body limit per upload via `/api/admin/media`. Keep uploaded images/PDFs under ~4.5 MB (or switch `/admin/media` to direct browser-to-Cloudinary signed uploads if larger files are needed).
- **Database Migrations:** When adding future Prisma migrations, run `npx prisma migrate deploy` with `DIRECT_DATABASE_URL` set (or add it to your deployment workflow).
