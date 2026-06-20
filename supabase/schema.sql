-- ============================================================
-- CENTRE PUB — Database Schema
-- Run this in Supabase SQL Editor to create all tables + RLS
-- ============================================================

-- 1. PROFILES TABLE (linked 1:1 to auth.users)
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  role TEXT NOT NULL DEFAULT 'client' CHECK (role IN ('client', 'admin')),
  full_name TEXT NOT NULL DEFAULT '',
  phone TEXT DEFAULT '',
  email TEXT DEFAULT '',
  company_name TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, phone, email)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    COALESCE(NEW.raw_user_meta_data->>'phone', ''),
    COALESCE(NEW.email, '')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 2. SERVICES TABLE
CREATE TABLE IF NOT EXISTS services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT 'Impression',
  turnaround_days INTEGER NOT NULL DEFAULT 5,
  price_display TEXT NOT NULL DEFAULT 'Sur devis',
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. REQUESTS TABLE
CREATE TABLE IF NOT EXISTS requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  service_id UUID NOT NULL REFERENCES services(id),
  quantity INTEGER NOT NULL DEFAULT 1,
  dimensions TEXT NOT NULL DEFAULT '',
  support_type TEXT NOT NULL DEFAULT 'Papier',
  paper_type TEXT DEFAULT '',
  digital_format TEXT DEFAULT '',
  urgency TEXT NOT NULL DEFAULT 'Standard' CHECK (urgency IN ('Standard', 'Urgent', 'Tres urgent')),
  notes TEXT DEFAULT '',
  preferred_date DATE,
  preferred_time_slot TEXT DEFAULT '',
  company_name TEXT DEFAULT '',
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'ready', 'delivered', 'cancelled')),
  admin_notes TEXT DEFAULT '',
  reference_number TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. PORTFOLIO TABLE
CREATE TABLE IF NOT EXISTS portfolio (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Print',
  image_url TEXT NOT NULL,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- ROW LEVEL SECURITY POLICIES
-- ============================================================

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE portfolio ENABLE ROW LEVEL SECURITY;

-- PROFILES policies
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Admins can view all profiles"
  ON profiles FOR SELECT
  USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );

-- SERVICES policies (public read, admin write)
CREATE POLICY "Anyone can view active services"
  ON services FOR SELECT
  USING (is_active = true);

CREATE POLICY "Admins can view all services"
  ON services FOR SELECT
  USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );

CREATE POLICY "Admins can insert services"
  ON services FOR INSERT
  WITH CHECK (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );

CREATE POLICY "Admins can update services"
  ON services FOR UPDATE
  USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );

CREATE POLICY "Admins can delete services"
  ON services FOR DELETE
  USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );

-- REQUESTS policies
CREATE POLICY "Clients can view own requests"
  ON requests FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Clients can insert own requests"
  ON requests FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Clients can cancel own pending requests"
  ON requests FOR UPDATE
  USING (
    auth.uid() = user_id
    AND status = 'pending'
  );

CREATE POLICY "Admins can view all requests"
  ON requests FOR SELECT
  USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );

CREATE POLICY "Admins can update all requests"
  ON requests FOR UPDATE
  USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );

-- PORTFOLIO policies (public read, admin write)
CREATE POLICY "Anyone can view portfolio"
  ON portfolio FOR SELECT
  USING (true);

CREATE POLICY "Admins can insert portfolio"
  ON portfolio FOR INSERT
  WITH CHECK (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );

CREATE POLICY "Admins can update portfolio"
  ON portfolio FOR UPDATE
  USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );

CREATE POLICY "Admins can delete portfolio"
  ON portfolio FOR DELETE
  USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );

-- ============================================================
-- SEED DATA (run after schema is created)
-- ============================================================

-- Seed services
INSERT INTO services (name, description, category, turnaround_days, price_display) VALUES
('Impression Flyer A5', 'Impression haute qualité de flyers A5 recto/verso, papier couché 135g', 'Impression', 3, 'À partir de 0.50 DH/u'),
('Impression Brochure 4 pages', 'Brochure A4 pliée 4 pages, papier couché 170g, couture ou agrafage', 'Impression', 5, 'À partir de 3.00 DH/u'),
('Carte de visite premium', 'Cartes de visite recto/verso, papier 350g couché mat ou brillant, pelliculage optionnel', 'Impression', 2, 'À partir de 0.80 DH/u'),
('Affiche grand format', 'Impression grande format jusqu''à 1.5m x 2m, papier photo ou bâche', 'Impression', 4, 'À partir de 25.00 DH/m²'),
('Mise en page catalogues', 'Conception et mise en page de catalogues produits (jusqu''à 24 pages)', 'Mise en page', 10, 'Sur devis'),
('Design logo & identité visuelle', 'Création de logo complet avec charte graphique et déclinaisons', 'Mise en page', 14, 'Sur devis'),
('Flyers numériques (PDF)', 'Création de fichiers PDF prêts pour diffusion numérique, format adaptatif', 'Digital', 2, 'À partir de 150.00 DH'),
('Montage vidéo publicitaire', 'Montage vidéo court (30-60s) pour réseaux sociaux et web', 'Digital', 5, 'À partir de 500.00 DH'),
('En-tête & papier à lettre', 'Design et impression d''en-têtes officiels et papier à lettre entreprise', 'Corporate', 3, 'À partir de 200.00 DH/lot'),
('Programme d''événement', 'Conception et impression de programmes pour événements et conférences', 'Corporate', 7, 'À partir de 5.00 DH/u');

-- Seed an admin profile (you must first create this user in Supabase Auth)
-- After creating admin@centrepub.ma in Supabase Auth dashboard, run:
-- UPDATE profiles SET role = 'admin' WHERE email = 'admin@centrepub.ma';

-- Seed portfolio entries
INSERT INTO portfolio (title, category, image_url, display_order) VALUES
('Campagne publicitaire FMCG', 'Print', 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=800', 1),
('Brochure catalogue industriel', 'Print', 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800', 2),
('Identité visuelle startup', 'Digital', 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800', 3),
('Affiche événementielle', 'Print', 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800', 4),
('Site web corporate', 'Digital', 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800', 5),
('Packaging produits', 'Print', 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800', 6);
