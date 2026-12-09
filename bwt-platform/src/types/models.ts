/**
 * Types métier BWT — au-dessus des types de base de données
 *
 * Ces types représentent les données telles qu'elles sont utilisées
 * dans l'application, après filtrage selon la visibilité et le rôle.
 */

import type { Database, UserRole, ExperienceLevel } from "./database";

type ProfileRow = Database["public"]["Tables"]["profiles"]["Row"];
type ProjectRow = Database["public"]["Tables"]["projects"]["Row"];
type OpportunityRow = Database["public"]["Tables"]["opportunities"]["Row"];
type EventRow = Database["public"]["Tables"]["events"]["Row"];
type ArticleRow = Database["public"]["Tables"]["articles"]["Row"];
type PartnerRow = Database["public"]["Tables"]["partners"]["Row"];
type CandidatureRow = Database["public"]["Tables"]["candidatures"]["Row"];

// ============================================================
// PROFILS
// ============================================================

/**
 * Données exposées publiquement (visiteur anonyme).
 * Champs conditionnels selon les paramètres de confidentialité.
 */
export type PublicProfile = {
  id: string;
  slug: string;
  first_name: string;
  /** Null si show_full_name = false */
  last_name: string | null;
  avatar_url: string | null;
  title: string | null;
  bio: string | null;
  domains: string[];
  skills: string[];
  /** Null si show_city = false */
  country: string | null;
  /** Null si show_city = false */
  city: string | null;
  /** Null si show_availability = false */
  is_available: boolean | null;
  experience_level: ExperienceLevel | null;
  linkedin_url: string | null;
  github_url: string | null;
  portfolio_url: string | null;
  twitter_url: string | null;
  other_url: string | null;
  other_url_label: string | null;
  /** Null si show_email = false */
  email: string | null;
  allow_contact_form: boolean;
  projects: PublicProject[];
};

/** Carte membre dans l'annuaire public */
export type PublicMemberCard = Pick<
  PublicProfile,
  | "id"
  | "slug"
  | "first_name"
  | "last_name"
  | "avatar_url"
  | "title"
  | "domains"
  | "country"
  | "city"
  | "is_available"
>;

/**
 * Données visibles aux membres connectées.
 * Inclut les membres sans profil public.
 */
export type MemberProfile = PublicProfile & {
  /** Toujours visible pour les membres connectées */
  last_name: string;
};

/** Profil complet visible par l'admin */
export type AdminProfile = ProfileRow & {
  projects: ProjectRow[];
};

/** Profil de la membre connectée (soi-même) */
export type OwnProfile = ProfileRow & {
  projects: ProjectRow[];
  notification_preferences: {
    notify_new_opportunities: boolean;
    notify_new_events: boolean;
    notify_bwt_news: boolean;
    notify_saved_deadlines: boolean;
  } | null;
};

// ============================================================
// PROJETS
// ============================================================

export type PublicProject = Pick<
  ProjectRow,
  "id" | "title" | "description" | "url" | "image_url" | "sort_order"
>;

// ============================================================
// OPPORTUNITÉS
// ============================================================

export type Opportunity = OpportunityRow;

export type OpportunityCard = Pick<
  OpportunityRow,
  | "id"
  | "slug"
  | "title"
  | "type"
  | "organization"
  | "location"
  | "is_remote"
  | "deadline"
  | "tags"
  | "is_featured"
  | "is_members_only"
>;

// ============================================================
// ÉVÉNEMENTS
// ============================================================

export type Event = EventRow;

export type EventCard = Pick<
  EventRow,
  | "id"
  | "slug"
  | "title"
  | "type"
  | "status"
  | "cover_url"
  | "starts_at"
  | "ends_at"
  | "location"
  | "is_members_only"
  | "organizer"
>;

// ============================================================
// ARTICLES
// ============================================================

export type Article = ArticleRow & {
  author: Pick<ProfileRow, "id" | "slug" | "first_name" | "last_name" | "avatar_url"> | null;
};

export type ArticleCard = Pick<
  ArticleRow,
  "id" | "slug" | "title" | "type" | "cover_url" | "excerpt" | "tags" | "published_at"
> & {
  author: Pick<ProfileRow, "first_name" | "last_name"> | null;
};

// ============================================================
// PARTENAIRES
// ============================================================

export type Partner = PartnerRow;

// ============================================================
// CANDIDATURES
// ============================================================

export type Candidature = CandidatureRow;

export type CandidatureListItem = Pick<
  CandidatureRow,
  | "id"
  | "created_at"
  | "first_name"
  | "last_name"
  | "email"
  | "domain"
  | "country"
  | "status"
>;

// ============================================================
// UTILISATEUR CONNECTÉ
// ============================================================

export type CurrentUser = {
  id: string;
  email: string;
  role: UserRole;
  profile: OwnProfile | null;
};
