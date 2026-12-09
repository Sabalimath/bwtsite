import { createClient } from "@/lib/supabase/server";
import { toPublicProfile } from "@/lib/utils/privacy";
import type { PublicMemberCard, PublicProfile } from "@/types/models";
import type { Database } from "@/types/database";

type ProfileRow = Database["public"]["Tables"]["profiles"]["Row"];
type ProjectRow = Database["public"]["Tables"]["projects"]["Row"];

type ProfileWithProjects = ProfileRow & { projects: ProjectRow[] };

/** Membres affichées sur la page d'accueil (allow_featured = true) */
export async function getFeaturedMembers(limit = 6): Promise<PublicMemberCard[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("profiles")
    .select(
      "id, slug, first_name, last_name, avatar_url, title, domains, country, city, is_available, show_full_name, show_city, show_availability",
    )
    .eq("is_public_profile", true)
    .eq("is_active", true)
    .eq("allow_featured", true)
    .order("created_at", { ascending: false })
    .limit(limit) as { data: Partial<ProfileRow>[] | null; error: unknown };

  if (error || !data) return [];

  return data.map((p) => ({
    id:           p.id ?? "",
    slug:         p.slug ?? "",
    first_name:   p.first_name ?? "",
    last_name:    p.show_full_name ? (p.last_name ?? null) : null,
    avatar_url:   p.avatar_url ?? null,
    title:        p.title ?? null,
    domains:      p.domains ?? [],
    country:      p.show_city ? (p.country ?? null) : null,
    city:         p.show_city ? (p.city ?? null) : null,
    is_available: p.show_availability ? (p.is_available ?? null) : null,
  }));
}

/** Annuaire public — membres avec profil public */
export async function getPublicMembers(options: {
  search?: string;
  domain?: string;
  country?: string;
  page?: number;
  limit?: number;
} = {}): Promise<{ members: PublicMemberCard[]; total: number }> {
  const supabase = await createClient();
  const { search, domain, country, page = 1, limit = 24 } = options;
  const offset = (page - 1) * limit;

  let query = supabase
    .from("profiles")
    .select(
      "id, slug, first_name, last_name, avatar_url, title, domains, country, city, is_available, show_full_name, show_city, show_availability, is_available",
      { count: "exact" },
    )
    .eq("is_public_profile", true)
    .eq("is_active", true)
    .order("first_name", { ascending: true })
    .range(offset, offset + limit - 1);

  if (search) {
    query = query.or(
      `first_name.ilike.%${search}%,last_name.ilike.%${search}%,title.ilike.%${search}%`,
    );
  }
  if (domain) {
    query = query.contains("domains", [domain]);
  }
  if (country) {
    query = query.eq("country", country);
  }

  const { data, count, error } = await query as {
    data: Partial<ProfileRow>[] | null;
    count: number | null;
    error: unknown;
  };

  if (error || !data) return { members: [], total: 0 };

  const members: PublicMemberCard[] = data.map((p) => ({
    id:           p.id ?? "",
    slug:         p.slug ?? "",
    first_name:   p.first_name ?? "",
    last_name:    p.show_full_name ? (p.last_name ?? null) : null,
    avatar_url:   p.avatar_url ?? null,
    title:        p.title ?? null,
    domains:      p.domains ?? [],
    country:      p.show_city ? (p.country ?? null) : null,
    city:         p.show_city ? (p.city ?? null) : null,
    is_available: p.show_availability ? (p.is_available ?? null) : null,
  }));

  return { members, total: count ?? 0 };
}

/** Profil public complet d'une membre par son slug */
export async function getPublicMemberBySlug(
  slug: string,
): Promise<PublicProfile | null> {
  const supabase = await createClient();

  const { data: profile, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("slug", slug)
    .eq("is_public_profile", true)
    .eq("is_active", true)
    .single() as { data: ProfileRow | null; error: unknown };

  if (error || !profile) return null;

  const { data: projects } = await supabase
    .from("projects")
    .select("*")
    .eq("profile_id", profile.id)
    .order("sort_order") as { data: ProjectRow[] | null; error: unknown };

  // Récupérer l'email si show_email = true
  let email: string | undefined;
  if (profile.show_email) {
    const { data: authUser } = await supabase.auth.admin.getUserById(profile.id);
    email = authUser?.user?.email;
  }

  return toPublicProfile(profile, projects ?? [], email);
}

/** Annuaire complet pour les membres connectées (toutes les actives) */
export async function getAllMembers(options: {
  search?: string;
  domain?: string;
  country?: string;
  availableOnly?: boolean;
  page?: number;
  limit?: number;
} = {}): Promise<{ members: PublicMemberCard[]; total: number }> {
  const supabase = await createClient();
  const { search, domain, country, availableOnly = false, page = 1, limit = 24 } = options;
  const offset = (page - 1) * limit;

  let query = supabase
    .from("profiles")
    .select(
      "id, slug, first_name, last_name, avatar_url, title, domains, country, city, is_available, show_full_name, show_city, show_availability",
      { count: "exact" },
    )
    .eq("is_active", true)
    .order("first_name", { ascending: true })
    .range(offset, offset + limit - 1);

  if (search) {
    query = query.or(
      `first_name.ilike.%${search}%,last_name.ilike.%${search}%,title.ilike.%${search}%`,
    );
  }
  if (domain) query = query.contains("domains", [domain]);
  if (country) query = query.eq("country", country);
  if (availableOnly) query = query.eq("is_available", true);

  const { data, count, error } = await query as {
    data: Partial<ProfileRow>[] | null;
    count: number | null;
    error: unknown;
  };

  if (error || !data) return { members: [], total: 0 };

  const members: PublicMemberCard[] = data.map((p) => ({
    id:           p.id ?? "",
    slug:         p.slug ?? "",
    first_name:   p.first_name ?? "",
    last_name:    p.show_full_name ? (p.last_name ?? null) : null,
    avatar_url:   p.avatar_url ?? null,
    title:        p.title ?? null,
    domains:      p.domains ?? [],
    country:      p.show_city ? (p.country ?? null) : null,
    city:         p.show_city ? (p.city ?? null) : null,
    is_available: p.show_availability ? (p.is_available ?? null) : null,
  }));

  return { members, total: count ?? 0 };
}

/** Nombre total de membres actives (pour les stats) */
export async function getMemberStats(): Promise<{
  totalMembers: number;
  totalCountries: number;
}> {
  const supabase = await createClient();

  const { count: totalMembers } = await supabase
    .from("profiles")
    .select("id", { count: "exact", head: true })
    .eq("is_active", true) as { count: number | null; error: unknown };

  const { data: countriesData } = await supabase
    .from("profiles")
    .select("country")
    .eq("is_active", true)
    .not("country", "is", null) as { data: { country: string | null }[] | null; error: unknown };

  const uniqueCountries = new Set(
    (countriesData ?? []).map((p) => p.country).filter(Boolean),
  ).size;

  return {
    totalMembers: totalMembers ?? 0,
    totalCountries: uniqueCountries,
  };
}
