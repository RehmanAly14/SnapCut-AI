# SnapCut AI — Deployment Guide

## 1. Deploy Frontend to Vercel

### Prerequisites
- [Vercel account](https://vercel.com)
- GitHub repository with your SnapCut AI code

### Steps

1. **Push to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial SnapCut AI build"
   git remote add origin https://github.com/YOUR_USERNAME/snapcut-ai.git
   git push -u origin main
   ```

2. **Import to Vercel**:
   - Go to [vercel.com/new](https://vercel.com/new)
   - Import your GitHub repository
   - Framework: **Next.js** (auto-detected)
   - Root directory: `./`

3. **Set Environment Variables** in Vercel dashboard → Settings → Environment Variables:
   ```
   NEXT_PUBLIC_SUPABASE_URL          = https://xxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY     = your-anon-key
   NEXT_PUBLIC_N8N_REMOVE_BG_WEBHOOK = https://your-n8n.com/webhook/remove-background
   NEXT_PUBLIC_N8N_PAYMENT_INIT_WEBHOOK = https://your-n8n.com/webhook/payment-init
   NEXT_PUBLIC_N8N_STRIPE_SESSION_WEBHOOK = https://your-n8n.com/webhook/stripe-session
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY = pk_live_...
   NEXT_PUBLIC_APP_URL               = https://your-domain.vercel.app
   ```

4. **Deploy** → Vercel automatically builds and deploys.

5. **Custom Domain** (optional): Settings → Domains → Add your domain.

---

## 2. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** and run the contents of `supabase/migrations/001_initial_schema.sql`
3. Go to **Authentication → Providers** → enable **Google** (for OAuth):
   - Add your Google OAuth client ID and secret
   - Add redirect URL: `https://your-domain.vercel.app/auth/callback`
4. Copy your **Project URL** and **anon key** into Vercel environment variables.

---

## 3. Host n8n

### Option A: n8n Cloud (Easiest)
1. Sign up at [n8n.cloud](https://n8n.cloud)
2. Create a new workflow instance
3. Import each workflow from `N8N_WORKFLOWS.md`
4. Set credentials (Supabase, Clipdrop, Cloudinary, Stripe, etc.)
5. Activate workflows and copy webhook URLs into Vercel env vars

### Option B: Self-hosted on Railway / Render
```bash
# Docker compose for n8n
version: '3'
services:
  n8n:
    image: n8nio/n8n
    ports:
      - "5678:5678"
    environment:
      - N8N_BASIC_AUTH_ACTIVE=true
      - N8N_BASIC_AUTH_USER=admin
      - N8N_BASIC_AUTH_PASSWORD=your-secure-password
      - WEBHOOK_URL=https://your-n8n-domain.com/
    volumes:
      - n8n_data:/home/node/.n8n
volumes:
  n8n_data:
```

---

## 4. Set Up Cloudinary

1. Create account at [cloudinary.com](https://cloudinary.com)
2. Go to **Settings → Upload → Upload Presets**
3. Create preset named `snapcut-processed`:
   - Signing mode: **Unsigned**
   - Folder: `snapcut`
4. Copy Cloud Name, API Key, API Secret into n8n credentials

---

## 5. Clipdrop API

1. Sign up at [clipdrop.co](https://clipdrop.co/apis)
2. Subscribe to the **Remove Background** API
3. Copy your API key into n8n

---

## 6. Payment Setup

### Stripe
1. Create account at [stripe.com](https://stripe.com)
2. Copy publishable key → Vercel env var
3. Copy secret key → n8n credentials
4. Set up webhook in Stripe dashboard pointing to your n8n `/webhook/payment-confirm`

### Easypaisa (EasyPay)
1. Register as merchant at [easypaisa.com.pk](https://easypaisa.com.pk)
2. Get Merchant ID and Hash Key from merchant portal
3. Add to n8n credentials

### JazzCash
1. Register at [jazzcash.com.pk](https://jazzcash.com.pk/merchant)
2. Get Merchant ID, Password, Integrity Salt
3. Add to n8n credentials

---

## 7. Post-Deployment Checklist

- [ ] Test guest image removal (no auth)
- [ ] Test signup flow and email confirmation
- [ ] Test login with email and Google
- [ ] Test image removal as logged-in user
- [ ] Verify credits deduct correctly
- [ ] Test dashboard shows image history
- [ ] Test pricing page and payment modal opens
- [ ] Test Stripe checkout (use test mode first)
- [ ] Verify payment/success and payment/cancel pages
- [ ] Check mobile responsiveness at 375px

---

## Security Best Practices

1. **API Keys**: All sensitive keys (Clipdrop, Cloudinary, Stripe secret, Supabase service key) are stored only in n8n — never in the frontend code or Vercel env vars.

2. **Supabase RLS**: Row Level Security ensures users can only read/delete their own images and payments. The service role key (used only in n8n) bypasses RLS for legitimate writes.

3. **Auth Token Validation**: n8n webhooks receive the Supabase access token in the `Authorization` header. Validate it by calling `supabase.auth.getUser(token)` inside n8n before processing.

4. **CORS**: Next.js App Router handles CORS automatically. Your n8n webhooks should only accept requests from your Vercel domain.

5. **Rate Limiting**: Consider adding n8n rate limiting nodes or Vercel middleware to prevent abuse.

6. **HTTPS Only**: Always use HTTPS for both your Vercel deployment and n8n instance.
