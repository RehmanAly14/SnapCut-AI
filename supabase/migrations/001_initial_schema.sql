-- ============================================================
-- SnapCut AI — Supabase Database Migrations
-- Run these in Supabase SQL Editor in order
-- ============================================================

-- 1. Users profiles table
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT NOT NULL,
  subscription_type TEXT NOT NULL DEFAULT 'free' CHECK (subscription_type IN ('free', 'pro', 'business')),
  credits_remaining INTEGER NOT NULL DEFAULT 3,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Row Level Security for profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can read own profile" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);
-- Service role (n8n uses service key) can insert/update all
CREATE POLICY "Service role full access on profiles" ON public.profiles USING (auth.role() = 'service_role');

-- Auto-create user profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, subscription_type, credits_remaining)
  VALUES (
    NEW.id,
    NEW.email,
    'free',
    3
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================================

-- 2. Images table
CREATE TABLE IF NOT EXISTS public.images (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  original_image_url TEXT,
  processed_image_url TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Row Level Security for images
ALTER TABLE public.images ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can read own images" ON public.images FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own images" ON public.images FOR DELETE USING (auth.uid() = user_id);
-- Service role can insert
CREATE POLICY "Service role can insert images" ON public.images FOR INSERT WITH CHECK (auth.role() = 'service_role');
CREATE POLICY "Service role full access on images" ON public.images USING (auth.role() = 'service_role');

-- ============================================================

-- 3. Payments table
CREATE TABLE IF NOT EXISTS public.payments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  amount NUMERIC(10, 2) NOT NULL,
  payment_method TEXT NOT NULL CHECK (payment_method IN ('easypaisa', 'jazzcash', 'stripe')),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'failed')),
  plan TEXT NOT NULL,
  transaction_id TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Row Level Security for payments
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can read own payments" ON public.payments FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Service role full access on payments" ON public.payments USING (auth.role() = 'service_role');

-- ============================================================
-- INDEXES for performance
CREATE INDEX IF NOT EXISTS images_user_id_idx ON public.images (user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS payments_user_id_idx ON public.payments (user_id, created_at DESC);
