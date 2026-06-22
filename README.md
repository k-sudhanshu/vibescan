# VibeScan AI

> Drop your photo. We'll read its vibe.

AI-powered captions, hashtags, Instagram strategy, and music suggestions — all from a single image upload.

## Features

- **Auto image selection** — upload up to 10 photos, best one picked automatically
- **5 caption tones** — aesthetic, casual, bold, funny, professional
- **Indian vibe detection** — Bollywood captions & soundtrack for desi photos
- **8 mood-matched hashtags** + Instagram strategy
- **Soundtrack** — Deezer preview with Bollywood fallback
- **Export** — crop & download (Post, Story, Profile)
- **Direct Share** — native share sheet (Instagram, WhatsApp, etc.)
- **Dark/light mode**

## Stack

- **Frontend:** Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS
- **Backend:** Next.js API Routes (`app/api/`)
- **AI:** Google Gemini (`gemini-flash-latest`) → Anthropic Haiku fallback
- **Music:** Deezer API → Last.fm → local mood map

---

## Project structure

```
vibescan/
├── app/                          # Next.js App Router
│   ├── api/                      # Backend API routes
│   │   ├── analyze/route.ts      # POST — AI image analysis
│   │   └── music/route.ts        # GET  — music search proxy
│   ├── globals.css               # Design system
│   ├── layout.tsx                # Root layout + theme
│   └── page.tsx                  # Main page (upload → analyze → results)
│
├── components/                   # Frontend UI components
│   ├── layout/Header.tsx
│   ├── upload/UploadZone.tsx
│   ├── analysis/LoadingScreen.tsx
│   └── results/                  # Result cards, share, export, etc.
│
├── services/                     # Business logic (server + client)
│   ├── ai/                       # Gemini, prompts, captions, templates
│   │   ├── providers.ts
│   │   ├── prompt.ts
│   │   ├── caption.ts
│   │   ├── templates.ts
│   │   └── cache.ts
│   └── music/                    # Deezer, Last.fm, local fallbacks
│       ├── index.ts
│       ├── deezer.ts
│       ├── lastfm.ts
│       └── local-map.ts
│
├── utils/                        # Pure utility functions
│   ├── image.ts                  # Canvas resize → base64
│   ├── share.ts                  # Web Share API helpers
│   └── scoring/                  # Image quality scoring (browser)
│
├── types/                        # Shared TypeScript types
│   └── index.ts
│
├── config/                       # App configuration
│   └── site.ts
│
├── public/                       # Static assets
├── .env.example                  # Environment variable template
├── .gitignore
├── vercel.json
├── next.config.js
├── package.json
└── tsconfig.json
```

---

## Local setup

### 1. Clone & install

```bash
git clone https://github.com/YOUR_USERNAME/vibescan.git
cd vibescan
npm install
```

### 2. Environment variables

```bash
cp .env.example .env.local
```

| Variable | Where to get it | Required |
|---|---|---|
| `GEMINI_API_KEY` | [aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey) | **Yes** (for AI captions) |
| `ANTHROPIC_API_KEY` | [console.anthropic.com](https://console.anthropic.com/) | Optional fallback |
| `NEXT_PUBLIC_LASTFM_KEY` | [last.fm/api](https://www.last.fm/api) | Optional (music) |
| `NEXT_PUBLIC_APP_URL` | Your production URL | Optional (defaults to localhost) |

Fill in `.env.local`:

```env
GEMINI_API_KEY=AIza_your_key_here
ANTHROPIC_API_KEY=
NEXT_PUBLIC_LASTFM_KEY=
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 4. Production build

```bash
npm run build
npm start
```

---

## GitHub setup (step-by-step)

### Step 1 — Create a GitHub repository

1. Go to [github.com/new](https://github.com/new)
2. Name it `vibescan` (or your preferred name)
3. Set visibility to **Public** or **Private**
4. **Do NOT** initialize with README (you already have one)
5. Click **Create repository**

### Step 2 — Initialize Git locally

From your project folder:

```bash
cd vibescan
git init
git add .
git commit -m "Initial commit: VibeScan AI"
```

> `.gitignore` excludes `.env.local`, `node_modules/`, `.next/`, and other sensitive/build files automatically.

### Step 3 — Push to GitHub

Replace `YOUR_USERNAME` with your GitHub username:

```bash
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/vibescan.git
git push -u origin main
```

### Step 4 — Verify on GitHub

1. Open `https://github.com/YOUR_USERNAME/vibescan`
2. Confirm all files are present
3. Confirm `.env.local` is **NOT** visible (it should be gitignored)

---

## Vercel deployment (step-by-step)

### Step 1 — Create a Vercel account

1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub (recommended)

### Step 2 — Import the project

1. Click **Add New → Project**
2. Select your `vibescan` GitHub repository
3. Vercel auto-detects **Next.js** — keep default settings:
   - **Framework Preset:** Next.js
   - **Build Command:** `npm run build`
   - **Output Directory:** `.next`
   - **Install Command:** `npm install`

### Step 3 — Add environment variables

Before deploying, expand **Environment Variables** and add:

| Name | Value | Environments |
|---|---|---|
| `GEMINI_API_KEY` | Your Gemini key | Production, Preview, Development |
| `ANTHROPIC_API_KEY` | (optional) | Production, Preview, Development |
| `NEXT_PUBLIC_LASTFM_KEY` | (optional) | Production, Preview, Development |
| `NEXT_PUBLIC_APP_URL` | `https://your-app.vercel.app` | Production |

> Never commit API keys to GitHub. Set them only in Vercel's dashboard.

### Step 4 — Deploy

1. Click **Deploy**
2. Wait ~1–2 minutes for the build
3. Your live URL will be something like `https://vibescan-xyz.vercel.app`

### Step 5 — Auto-deploy on push

Every push to `main` triggers a new Vercel deployment automatically.

To deploy manually from CLI:

```bash
npm i -g vercel
vercel login
vercel --prod
```

---

## Architecture

```
Browser  → Score images (canvas, no API)
         → POST /api/analyze (Gemini → Haiku → template fallback)
         → GET  /api/music   (Deezer → Last.fm → local/Bollywood fallback)
         → Results + Direct Share
```

## Cost at 1,000 sessions/day

| Layer | Cost |
|---|---|
| Browser scoring | $0 |
| Gemini Flash (free tier) | $0 |
| Haiku fallback | ~$0.19/day |
| Deezer + Last.fm | $0 |
| Vercel Hobby tier | $0 |

## License

MIT
