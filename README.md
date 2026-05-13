# TivraX — Deployment Guide

## Project Structure

```
tivrax/
├── src/
│   ├── App.jsx          ← Full website component
│   └── main.jsx         ← React entry point
├── index.html           ← HTML shell with SEO meta tags
├── package.json         ← Dependencies
├── vite.config.js       ← Build configuration
├── vercel.json          ← Vercel routing config
├── .gitignore           ← Git ignore rules
└── README.md            ← This file
```

---

## Step 1 — Upload to GitHub

1. Go to **github.com** → Sign in (or create free account)
2. Click **"New repository"**
3. Name it `tivrax-website` → set to **Private** → click **Create**
4. On the next screen, click **"uploading an existing file"**
5. Drag and drop the entire `tivrax` folder contents
6. Click **"Commit changes"**

---

## Step 2 — Deploy on Vercel

1. Go to **vercel.com** → Sign in with your GitHub account
2. Click **"Add New Project"**
3. Select your `tivrax-website` repository
4. Vercel will auto-detect it as a Vite project
5. Leave all settings as default
6. Click **"Deploy"**
7. Wait ~60 seconds → your site is live at `tivrax-website.vercel.app`

---

## Step 3 — Connect GoDaddy Domain

### In Vercel:
1. Go to your project → **Settings** → **Domains**
2. Click **"Add Domain"**
3. Enter your domain (e.g. `tivrax.com`)
4. Vercel will show you two DNS records to add

### In GoDaddy:
1. Log in to GoDaddy → **My Products** → **DNS** next to your domain
2. Delete any existing **A record** pointing to `@`
3. Add these two records:

| Type | Name | Value | TTL |
|------|------|-------|-----|
| A | @ | `76.76.21.21` | 600 |
| CNAME | www | `cname.vercel-dns.com` | 600 |

4. Save changes
5. Back in Vercel, click **"Verify"**
6. SSL certificate issues automatically — takes 5–30 minutes

---

## Local Development (optional)

```bash
# Install dependencies
npm install

# Run locally at http://localhost:5173
npm run dev

# Build for production
npm run build
```

---

## Future Updates

After the site is live, any update is:
1. Edit `src/App.jsx`
2. Push to GitHub
3. Vercel auto-redeploys in ~30 seconds

---

## Tech Stack

- **React 18** — UI framework
- **Vite 5** — Build tool
- **Recharts** — Data visualisation
- **Lucide React** — Icons
- **Google Fonts** — Bebas Neue · Inter · JetBrains Mono
- **Deployed on** — Vercel (free tier)
- **Domain** — GoDaddy (DNS only)

---

*TivraX Technologies Pvt. Ltd. — Haryana, India*  
*Built with TivraX brand system: Navy #0F2044 · Orange #FF6B1A · Gold #D4A843*
