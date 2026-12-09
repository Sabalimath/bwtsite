import { createClient } from "@/lib/supabase/server";
import type { Database, CandidatureStatus } from "@/types/database";
import type { CandidatureListItem } from "@/types/models";

type CandidatureRow  = Database["public"]["Tables"]["candidatures"]["Row"];
type ProfileRow      = Database["public"]["Tables"]["profiles"]["Row"];

// ── CANDIDATURES ─────────────────────────────────────────────

export async function getCandidatures(options: {
  status?: CandidatureStatus;
  search?: string;
  page?: number;
  limit?: number;
} = {}): Promise<{ candidatures: CandidatureListItem[]; total: number }> {
  const supabase = await createClient();
  const { status, search, page = 1, limit = 20 } = options;
  const offset = (page - 1) * limit;

  let query = supabase
    .from("candidatures")
    .select(
      "id, created_at, first_name, last_name, email, domain, country, status",
      { count: "exact" },
    )
    .order("created_at", { ascending: false })
    .range(offset, offset + limit - 1);

  if (status) query = query.eq("status", status);
  if (search) {
    query = query.or(
      `first_name.ilike.%${search}%,last_name.ilike.%${search}%,email.ilike.%${search}%`,
    );
  }

  const { data, count, error } = await query as {
    data: CandidatureListItem[] | null;
    count: number | null;
    error: unknown;
  };

  return { candidatures: data ?? [], total: count ?? 0 };
}

export async function getCandidatureById(
  id: string,
): Promise<CandidatureRow | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("candidatures")
    .select("*")
    .eq("id", id)
    .single() as { data: CandidatureRow | null; error: unknown };
  if (error || !data) return null;
  return data;
}

export async function getPendingCandidatureCount(): Promise<number> {
  const supabase = await createClient();
  const { count } = await supabase
    .from("candidatures")
    .select("id", { count: "exact", head: true })
    .eq("status", "pending") as { count: number | null; error: unknown };
  return count ?? 0;
}

// ── MEMBRES ──────────────────────────────────────────────────

export async function getAdminMembers(options: {
  search?: string;
  status?: "active" | "inactive";
  page?: number;
  limit?: number;
} = {}): Promise<{ members: Partial<ProfileRow>[]; total: number }> {
  const supabase = await createClient();
  const { search, status, page = 1, limit = 20 } = options;
  const offset = (page - 1) * limit;

  let query = supabase
    .from("profiles")
    .select(
      "id, slug, first_name, last_name, role, is_active, domains, country, created_at, last_seen_at",
      { count: "exact" },
    )
    .order("created_at", { ascending: false })
    .range(offset, offset + limit - 1);

  if (status === "active")   query = query.eq("is_active", true);
  if (status === "inactive") query = query.eq("is_active", false);
  if (search) {
    query = query.or(
      `first_name.ilike.%${search}%,last_name.ilike.%${search}%`,
    );
  }

  const { data, count, error } = await query as {
    data: Partial<ProfileRow>[] | null;
    count: number | null;
    error: unknown;
  };

  return { members: data ?? [], total: count ?? 0 };
}

export async function getAdminMemberById(
  id: string,
): Promise<ProfileRow | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", id)
    .single() as { data: ProfileRow | null; error: unknown };
  if (error || !data) return null;
  return data;
}

// ── DASHBOARD STATS ──────────────────────────────────────────

export async function getAdminDashboardStats(): Promise<{
  pendingCandidatures:   number;
  totalActiveMembers:    number;
  newMembersLast30Days:  number;
  activeOpportunities:   number;
  expiringSoonOpportunities: number;
  upcomingEvents:        number;
  draftArticles:         number;
}> {
  const supabase = await createClient();
  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
  const today         = new Date().toISOString().slice(0, 10);
  const in7Days       = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);

  const [
    { count: pending },
    { count: totalActive },
    { count: newMembers },
    { count: activeOpps },
    { count: expiring },
    { count: upcoming },
    { count: drafts },
  ] = await Promise.all([
    supabase.from("candidatures").select("id", { count: "exact", head: true }).eq("status", "pending"),
    supabase.from("profiles").select("id", { count: "exact", head: true }).eq("is_active", true),
    supabase.from("profiles").select("id", { count: "exact", head: true }).eq("is_active", true).gte("created_at", thirtyDaysAgo),
    supabase.from("opportunities").select("id", { count: "exact", head: true }).gte("deadline", today),
    supabase.from("opportunities").select("id", { count: "exact", head: true }).gte("deadline", today).lte("deadline", in7Days),
    supabase.from("events").select("id", { count: "exact", head: true }).eq("status", "upcoming"),
    supabase.from("articles").select("id", { count: "exact", head: true }).eq("status", "draft"),
  ]);

  return {
    pendingCandidatures:       pending ?? 0,
    totalActiveMembers:        totalActive ?? 0,
    newMembersLast30Days:      newMembers ?? 0,
    activeOpportunities:       activeOpps ?? 0,
    expiringSoonOpportunities: expiring ?? 0,
    upcomingEvents:            upcoming ?? 0,
    draftArticles:             drafts ?? 0,
  };
}
