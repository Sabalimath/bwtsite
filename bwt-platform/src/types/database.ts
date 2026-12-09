/**
 * Types de la base de données BWT
 *
 * Ce fichier sera remplacé par les types auto-générés via :
 * `supabase gen types typescript --project-id <id> > src/types/database.ts`
 *
 * En attendant la connexion au projet Supabase distant, les types
 * sont définis manuellement et correspondent exactement au schéma SQL.
 */

export type UserRole = "member" | "moderator" | "super_admin";
export type CandidatureStatus = "pending" | "on_hold" | "approved" | "rejected";
export type OpportunityType =
  | "emploi"
  | "stage"
  | "formation"
  | "bourse"
  | "concours"
  | "appel_candidatures"
  | "autre";
export type EventType = "en_ligne" | "presentiel" | "hybride";
export type EventStatus = "upcoming" | "ongoing" | "past" | "cancelled";
export type ArticleType = "actualite" | "portrait" | "ressource" | "temoignage";
export type ArticleStatus = "draft" | "published";
export type PartnerType = "institutionnel" | "sponsor" | "technique" | "media";
export type ExperienceLevel =
  | "etudiante"
  | "debutante"
  | "intermediaire"
  | "experte";

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          created_at: string;
          updated_at: string;
          first_name: string;
          last_name: string;
          slug: string;
          avatar_url: string | null;
          title: string | null;
          bio: string | null;
          experience_level: ExperienceLevel | null;
          is_available: boolean;
          domains: string[];
          skills: string[];
          country: string | null;
          city: string | null;
          linkedin_url: string | null;
          github_url: string | null;
          portfolio_url: string | null;
          twitter_url: string | null;
          other_url: string | null;
          other_url_label: string | null;
          role: UserRole;
          is_active: boolean;
          is_public_profile: boolean;
          show_full_name: boolean;
          show_city: boolean;
          show_email: boolean;
          show_availability: boolean;
          allow_contact_form: boolean;
          allow_featured: boolean;
          last_seen_at: string | null;
        };
        Insert: {
          id: string;
          first_name?: string;
          last_name?: string;
          slug: string;
          avatar_url?: string | null;
          title?: string | null;
          bio?: string | null;
          experience_level?: ExperienceLevel | null;
          is_available?: boolean;
          domains?: string[];
          skills?: string[];
          country?: string | null;
          city?: string | null;
          linkedin_url?: string | null;
          github_url?: string | null;
          portfolio_url?: string | null;
          twitter_url?: string | null;
          other_url?: string | null;
          other_url_label?: string | null;
          role?: UserRole;
          is_active?: boolean;
          is_public_profile?: boolean;
          show_full_name?: boolean;
          show_city?: boolean;
          show_email?: boolean;
          show_availability?: boolean;
          allow_contact_form?: boolean;
          allow_featured?: boolean;
        };
        Update: Partial<Database["public"]["Tables"]["profiles"]["Insert"]>;
      };

      projects: {
        Row: {
          id: string;
          profile_id: string;
          created_at: string;
          updated_at: string;
          title: string;
          description: string | null;
          url: string | null;
          image_url: string | null;
          sort_order: number;
        };
        Insert: {
          profile_id: string;
          title: string;
          description?: string | null;
          url?: string | null;
          image_url?: string | null;
          sort_order?: number;
        };
        Update: Partial<Database["public"]["Tables"]["projects"]["Insert"]>;
      };

      candidatures: {
        Row: {
          id: string;
          created_at: string;
          updated_at: string;
          first_name: string;
          last_name: string;
          email: string;
          country: string;
          city: string | null;
          domain: string;
          experience_level: ExperienceLevel;
          bio: string;
          linkedin_url: string | null;
          how_found_bwt: string | null;
          motivation: string;
          status: CandidatureStatus;
          processed_by: string | null;
          processed_at: string | null;
          internal_note: string | null;
          rejection_sent: boolean;
          profile_id: string | null;
        };
        Insert: {
          first_name: string;
          last_name: string;
          email: string;
          country: string;
          city?: string | null;
          domain: string;
          experience_level: ExperienceLevel;
          bio: string;
          linkedin_url?: string | null;
          how_found_bwt?: string | null;
          motivation: string;
        };
        Update: Partial<{
          status: CandidatureStatus;
          processed_by: string | null;
          processed_at: string | null;
          internal_note: string | null;
          rejection_sent: boolean;
          profile_id: string | null;
        }>;
      };

      candidature_notes: {
        Row: {
          id: string;
          candidature_id: string;
          author_id: string;
          created_at: string;
          content: string;
        };
        Insert: {
          candidature_id: string;
          author_id: string;
          content: string;
        };
        Update: never;
      };

      opportunities: {
        Row: {
          id: string;
          created_at: string;
          updated_at: string;
          title: string;
          slug: string;
          type: OpportunityType;
          organization: string;
          description: string;
          location: string | null;
          is_remote: boolean;
          deadline: string;
          external_url: string;
          tags: string[];
          is_featured: boolean;
          is_members_only: boolean;
          created_by: string | null;
        };
        Insert: {
          title: string;
          slug: string;
          type: OpportunityType;
          organization: string;
          description: string;
          location?: string | null;
          is_remote?: boolean;
          deadline: string;
          external_url: string;
          tags?: string[];
          is_featured?: boolean;
          is_members_only?: boolean;
          created_by?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["opportunities"]["Insert"]>;
      };

      saved_opportunities: {
        Row: {
          profile_id: string;
          opportunity_id: string;
          saved_at: string;
        };
        Insert: {
          profile_id: string;
          opportunity_id: string;
        };
        Update: never;
      };

      events: {
        Row: {
          id: string;
          created_at: string;
          updated_at: string;
          title: string;
          slug: string;
          type: EventType;
          status: EventStatus;
          description: string;
          cover_url: string | null;
          starts_at: string;
          ends_at: string | null;
          location: string | null;
          registration_url: string | null;
          organizer: string | null;
          is_members_only: boolean;
          created_by: string | null;
        };
        Insert: {
          title: string;
          slug: string;
          type: EventType;
          status?: EventStatus;
          description: string;
          cover_url?: string | null;
          starts_at: string;
          ends_at?: string | null;
          location?: string | null;
          registration_url?: string | null;
          organizer?: string | null;
          is_members_only?: boolean;
          created_by?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["events"]["Insert"]>;
      };

      articles: {
        Row: {
          id: string;
          created_at: string;
          updated_at: string;
          published_at: string | null;
          title: string;
          slug: string;
          type: ArticleType;
          status: ArticleStatus;
          content: string;
          cover_url: string | null;
          excerpt: string | null;
          tags: string[];
          author_id: string | null;
          featured_member_id: string | null;
          featured_member_consented: boolean;
        };
        Insert: {
          title: string;
          slug: string;
          type: ArticleType;
          status?: ArticleStatus;
          content: string;
          cover_url?: string | null;
          excerpt?: string | null;
          tags?: string[];
          author_id?: string | null;
          featured_member_id?: string | null;
          featured_member_consented?: boolean;
        };
        Update: Partial<Database["public"]["Tables"]["articles"]["Insert"]>;
      };

      partners: {
        Row: {
          id: string;
          created_at: string;
          updated_at: string;
          name: string;
          logo_url: string | null;
          description: string | null;
          website_url: string | null;
          type: PartnerType;
          sort_order: number;
          is_active: boolean;
        };
        Insert: {
          name: string;
          logo_url?: string | null;
          description?: string | null;
          website_url?: string | null;
          type: PartnerType;
          sort_order?: number;
          is_active?: boolean;
        };
        Update: Partial<Database["public"]["Tables"]["partners"]["Insert"]>;
      };

      notification_preferences: {
        Row: {
          profile_id: string;
          updated_at: string;
          notify_new_opportunities: boolean;
          notify_new_events: boolean;
          notify_bwt_news: boolean;
          notify_saved_deadlines: boolean;
        };
        Insert: {
          profile_id: string;
          notify_new_opportunities?: boolean;
          notify_new_events?: boolean;
          notify_bwt_news?: boolean;
          notify_saved_deadlines?: boolean;
        };
        Update: Partial<
          Omit<
            Database["public"]["Tables"]["notification_preferences"]["Insert"],
            "profile_id"
          >
        >;
      };
    };

    Functions: {
      auth_user_role: { Args: Record<never, never>; Returns: UserRole };
      is_admin: { Args: Record<never, never>; Returns: boolean };
      is_super_admin: { Args: Record<never, never>; Returns: boolean };
      slugify: { Args: { input: string }; Returns: string };
    };
  };
}
