import { createClient } from "@/lib/supabase/server";
import type { Opportunity, OpportunityCard } from "@/types/models";
import type { Database, OpportunityType } from "@/types/database";

const asInsert = (v: unknown): never => v as never;

type OpportunityRow = Database["public"]["Tables"]["opportunities"]["Row"];

/** 3 opportunités récentes pour la page d'accueil (non expirées, publiques) */
export async function getRecentOpportunities(limit = 3): Promise<OpportunityCard[]> {
  const supabase = await createClient();
  const today = new Date().toISOString().slice(0, 10);

  const { data, error } = await supabase
    .from("opportunities")
    .select(
      "id, slug, title, type, organization, location, is_remote, deadline, tags, is_featured, is_members_only",
    )
    .eq("is_members_only", false)
    .gte("deadline", today)
    .order("is_featured", { ascending: false })
    .order("deadline", { ascending: true })
    .limit(limit) as { data: OpportunityCard[] | null; error: unknown };

  if (error || !data) return [];
  return data;
}

/** Liste filtrée pour la page /opportunites */
export async function getOpportunities(options: {
  type?: OpportunityType;
  search?: string;
  country?: string;
  includeExpired?: boolean;
  membersOnly?: boolean; // true = membre connectée
  page?: number;
  limit?: number;
} = {}): Promise<{ opportunities: OpportunityCard[]; total: number }> {
  const supabase = await createClient();
  const {
    type,
    search,
    country,
    includeExpired = false,
    membersOnly = false,
    page = 1,
    limit = 10,
  } = options;

  const offset = (page - 1) * limit;
  const today = new Date().toISOString().slice(0, 10);

  let query = supabase
    .from("opportunities")
    .select(
      "id, slug, title, type, organization, location, is_remote, deadline, tags, is_featured, is_members_only",
      { count: "exact" },
    )
    .order("is_featured", { ascending: false })
    .order("deadline", { ascending: true })
    .range(offset, offset + limit - 1);

  if (!membersOnly) query = query.eq("is_members_only", false);
  if (!includeExpired) query = query.gte("deadline", today);
  if (type) query = query.eq("type", type);
  if (search) query = query.ilike("title", `%${search}%`);
  if (country) query = query.ilike("location", `%${country}%`);

  const { data, count, error } = await query as {
    data: OpportunityCard[] | null;
    count: number | null;
    error: unknown;
  };

  if (error || !data) return { opportunities: [], total: 0 };
  return { opportunities: data, total: count ?? 0 };
}

/** Opportunités sauvegardées par une membre */
export async function getSavedOpportunities(
  profileId: string,
): Promise<OpportunityCard[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("saved_opportunities")
    .select(
      "opportunity_id, opportunities(id, slug, title, type, organization, location, is_remote, deadline, tags, is_featured, is_members_only)",
    )
    .eq("profile_id", profileId)
    .order("saved_at", { ascending: false }) as {
    data: { opportunities: OpportunityCard | null }[] | null;
    error: unknown;
  };

  if (error || !data) return [];
  return data.map((row) => row.opportunities).filter(Boolean) as OpportunityCard[];
}

/** Sauvegarder ou retirer une opportunité */
export async function toggleSavedOpportunity(
  profileId: string,
  opportunityId: string,
): Promise<{ saved: boolean }> {
  const supabase = await createClient();

  const { data: existing } = await supabase
    .from("saved_opportunities")
    .select("opportunity_id")
    .eq("profile_id", profileId)
    .eq("opportunity_id", opportunityId)
    .single();

  if (existing) {
    await supabase
      .from("saved_opportunities")
      .delete()
      .eq("profile_id", profileId)
      .eq("opportunity_id", opportunityId);
    return { saved: false };
  } else {
    await supabase
      .from("saved_opportunities")
      .insert(asInsert({ profile_id: profileId, opportunity_id: opportunityId }));
    return { saved: true };
  }
}

/** Détail d'une opportunité par slug */
export async function getOpportunityBySlug(
  slug: string,
  isAuthenticated = false,
): Promise<Opportunity | null> {
  const supabase = await createClient();

  let query = supabase
    .from("opportunities")
    .select("*")
    .eq("slug", slug);

  if (!isAuthenticated) {
    query = query.eq("is_members_only", false);
  }

  const { data, error } = await query.single() as {
    data: OpportunityRow | null;
    error: unknown;
  };

  if (error || !data) return null;
  return data;
}
