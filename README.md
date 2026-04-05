# SnapCut AI

AI-powered background removal SaaS built with Next.js, Supabase, and n8n.

## Tech Stack
- **Frontend**: Next.js 15 (App Router), React 19, Tailwind CSS
- **Auth & DB**: Supabase
- **Backend**: n8n webhooks
- **Image API**: Clipdrop
- **Storage**: Cloudinary
- **Payments**: Easypaisa, JazzCash, Stripe

## Getting Started

1. Copy environment variables:
```bash
cp .env.example .env.local
```

2. Fill in your actual values in `.env.local`

3. Install and run:
```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment
See `DEPLOYMENT.md` for full Vercel + n8n deployment instructions.
