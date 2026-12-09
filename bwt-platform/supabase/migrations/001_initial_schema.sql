-- ============================================================
-- BWT Platform — Migration initiale
-- Version : 001
-- ============================================================

-- ============================================================
-- EXTENSIONS
-- ============================================================
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================
-- ÉNUMÉRATIONS
-- ============================================================

CREATE TYPE user_role AS ENUM (
  'member',
  'moderator',
  'super_admin'
);

CREATE TYPE candidature_status AS ENUM (
  'pending',
  'on_hold',
  'approved',
  'rejected'
);

CREATE TYPE opportunity_type AS ENUM (
  'emploi',
  'stage',
  'formation',
  'bourse',
  'concours',
  'appel_candidatures',
  'autre'
);

CREATE TYPE event_type AS ENUM (
  'en_ligne',
  'presentiel',
  'hybride'
);

CREATE TYPE event_status AS ENUM (
  'upcoming',
  'ongoing',
  'past',
  'cancelled'
);

CREATE TYPE article_type AS ENUM (
  'actualite',
  'portrait',
  'ressource',
  'temoignage'
);

CREATE TYPE article_status AS ENUM (
  'draft',
  'published'
);

CREATE TYPE partner_type AS ENUM (
  'institutionnel',
  'sponsor',
  'technique',
  'media'
);

CREATE TYPE experience_level AS ENUM (
  'etudiante',
  'debutante',
  'intermediaire',
  'experte'
);

-- ============================================================
-- FONCTION SLUGIFY
-- ============================================================
CREATE OR REPLACE FUNCTION slugify(input TEXT)
RETURNS TEXT LANGUAGE plpgsql IMMUTABLE AS $$
DECLARE
  result TEXT;
BEGIN
  result := lower(input);
  result := regexp_replace(result, '[àáâãäå]', 'a', 'g');
  result := regexp_replace(result, '[èéêë]',   'e', 'g');
  result := regexp_replace(result, '[ìíîï]',   'i', 'g');
  result := regexp_replace(result, '[òóôõö]',  'o', 'g');
  result := regexp_replace(result, '[ùúûü]',   'u', 'g');
  result := regexp_replace(result, '[ýÿ]',     'y', 'g');
  result := regexp_replace(result, '[ç]',      'c', 'g');
  result := regexp_replace(result, '[ñ]',      'n', 'g');
  result := regexp_replace(result, '[^a-z0-9\s-]', '', 'g');
  result := regexp_replace(result, '[\s-]+', '-', 'g');
  result := trim(both '-' from result);
  RETURN result;
END;
$$;

-- ============================================================
-- TABLE : PROFILES
-- ============================================================
CREATE TABLE profiles (
  id               UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT now(),

  -- Identité
  first_name       TEXT NOT NULL DEFAULT '',
  last_name        TEXT NOT NULL DEFAULT '',
  slug             TEXT UNIQUE NOT NULL,
  avatar_url       TEXT,

  -- Profil professionnel
  title            TEXT,
  bio              TEXT,
  experience_level experience_level,
  is_available     BOOLEAN NOT NULL DEFAULT false,
  domains          TEXT[] NOT NULL DEFAULT '{}',
  skills           TEXT[] NOT NULL DEFAULT '{}',

  -- Localisation
  country          TEXT,
  city             TEXT,

  -- Liens professionnels
  linkedin_url     TEXT,
  github_url       TEXT,
  portfolio_url    TEXT,
  twitter_url      TEXT,
  other_url        TEXT,
  other_url_label  TEXT,

  -- Rôle et statut
  role             user_role NOT NULL DEFAULT 'member',
  is_active        BOOLEAN NOT NULL DEFAULT true,

  -- Paramètres de confidentialité
  is_public_profile      BOOLEAN NOT NULL DEFAULT false,
  show_full_name         BOOLEAN NOT NULL DEFAULT true,
  show_city              BOOLEAN NOT NULL DEFAULT true,
  show_email             BOOLEAN NOT NULL DEFAULT false,
  show_availability      BOOLEAN NOT NULL DEFAULT true,
  allow_contact_form     BOOLEAN NOT NULL DEFAULT true,
  allow_featured         BOOLEAN NOT NULL DEFAULT false,

  -- Métadonnées
  last_seen_at     TIMESTAMPTZ,

  CONSTRAINT bio_max_length CHECK (bio IS NULL OR char_length(bio) <= 500)
);

-- Index
CREATE INDEX profiles_slug_idx ON profiles(slug);
CREATE INDEX profiles_is_public_idx ON profiles(is_public_profile, is_active);
CREATE INDEX profiles_role_idx ON profiles(role);
CREATE INDEX profiles_domains_idx ON profiles USING GIN(domains);

-- ============================================================
-- TABLE : PROJECTS
-- ============================================================
CREATE TABLE projects (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id   UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT now(),

  title        TEXT NOT NULL,
  description  TEXT,
  url          TEXT,
  image_url    TEXT,
  sort_order   SMALLINT NOT NULL DEFAULT 0
);

CREATE INDEX projects_profile_id_idx ON projects(profile_id);

-- Contrainte : max 5 projets par profil
CREATE OR REPLACE FUNCTION check_max_projects()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  IF (SELECT COUNT(*) FROM projects WHERE profile_id = NEW.profile_id) >= 5 THEN
    RAISE EXCEPTION 'Maximum 5 projects per profile';
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER enforce_max_projects
  BEFORE INSERT ON projects
  FOR EACH ROW EXECUTE FUNCTION check_max_projects();

-- ============================================================
-- TABLE : CANDIDATURES
-- ============================================================
CREATE TABLE candidatures (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT now(),

  first_name        TEXT NOT NULL,
  last_name         TEXT NOT NULL,
  email             TEXT NOT NULL,
  country           TEXT NOT NULL,
  city              TEXT,
  domain            TEXT NOT NULL,
  experience_level  experience_level NOT NULL,
  bio               TEXT NOT NULL,
  linkedin_url      TEXT,
  how_found_bwt     TEXT,
  motivation        TEXT NOT NULL,

  status            candidature_status NOT NULL DEFAULT 'pending',
  processed_by      UUID REFERENCES profiles(id) ON DELETE SET NULL,
  processed_at      TIMESTAMPTZ,

  internal_note     TEXT,
  rejection_sent    BOOLEAN NOT NULL DEFAULT false,

  profile_id        UUID REFERENCES profiles(id) ON DELETE SET NULL,

  CONSTRAINT candidatures_email_unique UNIQUE (email)
);

CREATE INDEX candidatures_status_idx ON candidatures(status);
CREATE INDEX candidatures_email_idx ON candidatures(email);
CREATE INDEX candidatures_created_at_idx ON candidatures(created_at DESC);

-- ============================================================
-- TABLE : CANDIDATURE NOTES
-- ============================================================
CREATE TABLE candidature_notes (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  candidature_id   UUID NOT NULL REFERENCES candidatures(id) ON DELETE CASCADE,
  author_id        UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT now(),
  content          TEXT NOT NULL
);

CREATE INDEX candidature_notes_candidature_idx ON candidature_notes(candidature_id);

-- ============================================================
-- TABLE : OPPORTUNITIES
-- ============================================================
CREATE TABLE opportunities (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at       TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT now(),

  title            TEXT NOT NULL,
  slug             TEXT UNIQUE NOT NULL,
  type             opportunity_type NOT NULL,
  organization     TEXT NOT NULL,
  description      TEXT NOT NULL,
  location         TEXT,
  is_remote        BOOLEAN NOT NULL DEFAULT false,
  deadline         DATE NOT NULL,
  external_url     TEXT NOT NULL,
  tags             TEXT[] NOT NULL DEFAULT '{}',
  is_featured      BOOLEAN NOT NULL DEFAULT false,
  is_members_only  BOOLEAN NOT NULL DEFAULT false,

  created_by       UUID REFERENCES profiles(id) ON DELETE SET NULL
);

CREATE INDEX opportunities_type_idx ON opportunities(type);
CREATE INDEX opportunities_deadline_idx ON opportunities(deadline);
CREATE INDEX opportunities_is_featured_idx ON opportunities(is_featured);
CREATE INDEX opportunities_tags_idx ON opportunities USING GIN(tags);

-- ============================================================
-- TABLE : SAVED OPPORTUNITIES
-- ============================================================
CREATE TABLE saved_opportunities (
  profile_id      UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  opportunity_id  UUID NOT NULL REFERENCES opportunities(id) ON DELETE CASCADE,
  saved_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (profile_id, opportunity_id)
);

-- ============================================================
-- TABLE : EVENTS
-- ============================================================
CREATE TABLE events (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at       TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT now(),

  title            TEXT NOT NULL,
  slug             TEXT UNIQUE NOT NULL,
  type             event_type NOT NULL,
  status           event_status NOT NULL DEFAULT 'upcoming',
  description      TEXT NOT NULL,
  cover_url        TEXT,
  starts_at        TIMESTAMPTZ NOT NULL,
  ends_at          TIMESTAMPTZ,
  location         TEXT,
  registration_url TEXT,
  organizer        TEXT,
  is_members_only  BOOLEAN NOT NULL DEFAULT false,

  created_by       UUID REFERENCES profiles(id) ON DELETE SET NULL
);

CREATE INDEX events_status_idx ON events(status);
CREATE INDEX events_starts_at_idx ON events(starts_at);

-- ============================================================
-- TABLE : ARTICLES
-- ============================================================
CREATE TABLE articles (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at       TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT now(),
  published_at     TIMESTAMPTZ,

  title            TEXT NOT NULL,
  slug             TEXT UNIQUE NOT NULL,
  type             article_type NOT NULL,
  status           article_status NOT NULL DEFAULT 'draft',
  content          TEXT NOT NULL,
  cover_url        TEXT,
  excerpt          TEXT,
  tags             TEXT[] NOT NULL DEFAULT '{}',

  author_id        UUID REFERENCES profiles(id) ON DELETE SET NULL,

  featured_member_id        UUID REFERENCES profiles(id) ON DELETE SET NULL,
  featured_member_consented BOOLEAN NOT NULL DEFAULT false
);

CREATE INDEX articles_status_idx ON articles(status);
CREATE INDEX articles_published_at_idx ON articles(published_at DESC);
CREATE INDEX articles_type_idx ON articles(type);

-- ============================================================
-- TABLE : PARTNERS
-- ============================================================
CREATE TABLE partners (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT now(),

  name         TEXT NOT NULL,
  logo_url     TEXT,
  description  TEXT,
  website_url  TEXT,
  type         partner_type NOT NULL,
  sort_order   SMALLINT NOT NULL DEFAULT 0,
  is_active    BOOLEAN NOT NULL DEFAULT true
);

CREATE INDEX partners_is_active_idx ON partners(is_active, sort_order);

-- ============================================================
-- TABLE : NOTIFICATION PREFERENCES
-- ============================================================
CREATE TABLE notification_preferences (
  profile_id               UUID PRIMARY KEY REFERENCES profiles(id) ON DELETE CASCADE,
  updated_at               TIMESTAMPTZ NOT NULL DEFAULT now(),

  notify_new_opportunities BOOLEAN NOT NULL DEFAULT true,
  notify_new_events        BOOLEAN NOT NULL DEFAULT true,
  notify_bwt_news          BOOLEAN NOT NULL DEFAULT true,
  notify_saved_deadlines   BOOLEAN NOT NULL DEFAULT true
);

-- ============================================================
-- TRIGGERS : updated_at automatique
-- ============================================================
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

CREATE TRIGGER profiles_updated_at
  BEFORE UPDATE ON profiles FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER projects_updated_at
  BEFORE UPDATE ON projects FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER candidatures_updated_at
  BEFORE UPDATE ON candidatures FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER opportunities_updated_at
  BEFORE UPDATE ON opportunities FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER events_updated_at
  BEFORE UPDATE ON events FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER articles_updated_at
  BEFORE UPDATE ON articles FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER partners_updated_at
  BEFORE UPDATE ON partners FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ============================================================
-- TRIGGER : Création automatique du profil après auth.users
-- ============================================================
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  base_slug TEXT;
  final_slug TEXT;
  suffix TEXT;
BEGIN
  base_slug := slugify(
    COALESCE(NEW.raw_user_meta_data->>'first_name', 'membre') || '-' ||
    COALESCE(NEW.raw_user_meta_data->>'last_name', 'bwt')
  );
  suffix := substr(replace(NEW.id::text, '-', ''), 1, 6);
  final_slug := base_slug || '-' || suffix;

  INSERT INTO public.profiles (
    id,
    first_name,
    last_name,
    slug
  ) VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'first_name', ''),
    COALESCE(NEW.raw_user_meta_data->>'last_name', ''),
    final_slug
  );

  INSERT INTO public.notification_preferences (profile_id)
  VALUES (NEW.id);

  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- ============================================================
-- FONCTIONS HELPERS RLS
-- ============================================================

CREATE OR REPLACE FUNCTION auth_user_role()
RETURNS user_role LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT role FROM profiles WHERE id = auth.uid()
$$;

CREATE OR REPLACE FUNCTION is_admin()
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT COALESCE(
    (SELECT role IN ('moderator', 'super_admin') FROM profiles WHERE id = auth.uid()),
    false
  )
$$;

CREATE OR REPLACE FUNCTION is_super_admin()
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT COALESCE(
    (SELECT role = 'super_admin' FROM profiles WHERE id = auth.uid()),
    false
  )
$$;

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

ALTER TABLE profiles                 ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects                 ENABLE ROW LEVEL SECURITY;
ALTER TABLE candidatures             ENABLE ROW LEVEL SECURITY;
ALTER TABLE candidature_notes        ENABLE ROW LEVEL SECURITY;
ALTER TABLE opportunities            ENABLE ROW LEVEL SECURITY;
ALTER TABLE saved_opportunities      ENABLE ROW LEVEL SECURITY;
ALTER TABLE events                   ENABLE ROW LEVEL SECURITY;
ALTER TABLE articles                 ENABLE ROW LEVEL SECURITY;
ALTER TABLE partners                 ENABLE ROW LEVEL SECURITY;
ALTER TABLE notification_preferences ENABLE ROW LEVEL SECURITY;

-- ── PROFILES ──────────────────────────────────────────────
CREATE POLICY "profiles_public_read"
  ON profiles FOR SELECT
  USING (is_public_profile = true AND is_active = true);

CREATE POLICY "profiles_member_read"
  ON profiles FOR SELECT
  TO authenticated
  USING (is_active = true);

CREATE POLICY "profiles_own_update"
  ON profiles FOR UPDATE
  TO authenticated
  USING (id = auth.uid())
  WITH CHECK (
    id = auth.uid() AND
    role = (SELECT role FROM profiles WHERE id = auth.uid())
  );

CREATE POLICY "profiles_admin_update"
  ON profiles FOR UPDATE
  TO authenticated
  USING (is_admin());

CREATE POLICY "profiles_super_admin_delete"
  ON profiles FOR DELETE
  TO authenticated
  USING (is_super_admin() AND id != auth.uid());

-- ── PROJECTS ──────────────────────────────────────────────
CREATE POLICY "projects_public_read"
  ON projects FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.id = projects.profile_id
        AND p.is_public_profile = true
        AND p.is_active = true
    )
  );

CREATE POLICY "projects_member_read"
  ON projects FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.id = projects.profile_id AND p.is_active = true
    )
  );

CREATE POLICY "projects_own_crud"
  ON projects FOR ALL
  TO authenticated
  USING (profile_id = auth.uid())
  WITH CHECK (profile_id = auth.uid());

CREATE POLICY "projects_admin_read"
  ON projects FOR SELECT
  TO authenticated
  USING (is_admin());

-- ── CANDIDATURES ──────────────────────────────────────────
CREATE POLICY "candidatures_public_insert"
  ON candidatures FOR INSERT
  WITH CHECK (true);

CREATE POLICY "candidatures_admin_read"
  ON candidatures FOR SELECT
  TO authenticated
  USING (is_admin());

CREATE POLICY "candidatures_admin_update"
  ON candidatures FOR UPDATE
  TO authenticated
  USING (is_admin());

CREATE POLICY "candidatures_super_admin_delete"
  ON candidatures FOR DELETE
  TO authenticated
  USING (is_super_admin());

-- ── CANDIDATURE NOTES ─────────────────────────────────────
CREATE POLICY "candidature_notes_admin_crud"
  ON candidature_notes FOR ALL
  TO authenticated
  USING (is_admin())
  WITH CHECK (is_admin());

-- ── OPPORTUNITIES ─────────────────────────────────────────
CREATE POLICY "opportunities_public_read"
  ON opportunities FOR SELECT
  USING (is_members_only = false);

CREATE POLICY "opportunities_member_read"
  ON opportunities FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "opportunities_admin_crud"
  ON opportunities FOR ALL
  TO authenticated
  USING (is_admin())
  WITH CHECK (is_admin());

-- ── SAVED OPPORTUNITIES ───────────────────────────────────
CREATE POLICY "saved_opportunities_own_crud"
  ON saved_opportunities FOR ALL
  TO authenticated
  USING (profile_id = auth.uid())
  WITH CHECK (profile_id = auth.uid());

-- ── EVENTS ────────────────────────────────────────────────
CREATE POLICY "events_public_read"
  ON events FOR SELECT
  USING (is_members_only = false);

CREATE POLICY "events_member_read"
  ON events FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "events_admin_crud"
  ON events FOR ALL
  TO authenticated
  USING (is_admin())
  WITH CHECK (is_admin());

-- ── ARTICLES ──────────────────────────────────────────────
CREATE POLICY "articles_public_read"
  ON articles FOR SELECT
  USING (status = 'published');

CREATE POLICY "articles_admin_read"
  ON articles FOR SELECT
  TO authenticated
  USING (is_admin());

CREATE POLICY "articles_admin_crud"
  ON articles FOR ALL
  TO authenticated
  USING (is_admin())
  WITH CHECK (is_admin());

-- ── PARTNERS ──────────────────────────────────────────────
CREATE POLICY "partners_public_read"
  ON partners FOR SELECT
  USING (is_active = true);

CREATE POLICY "partners_super_admin_crud"
  ON partners FOR ALL
  TO authenticated
  USING (is_super_admin())
  WITH CHECK (is_super_admin());

-- ── NOTIFICATION PREFERENCES ──────────────────────────────
CREATE POLICY "notification_prefs_own_crud"
  ON notification_preferences FOR ALL
  TO authenticated
  USING (profile_id = auth.uid())
  WITH CHECK (profile_id = auth.uid());
