import { createClient } from "@/lib/supabase/server";
import type { Event, EventCard } from "@/types/models";
import type { Database } from "@/types/database";

type EventRow = Database["public"]["Tables"]["events"]["Row"];

/** Prochain événement BWT pour la page d'accueil */
export async function getNextEvent(): Promise<EventCard | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("events")
    .select(
      "id, slug, title, type, status, cover_url, starts_at, ends_at, location, is_members_only, organizer",
    )
    .eq("is_members_only", false)
    .eq("status", "upcoming")
    .order("starts_at", { ascending: true })
    .limit(1)
    .single() as { data: EventCard | null; error: unknown };

  if (error || !data) return null;
  return data;
}

/** Liste des événements pour /evenements */
export async function getEvents(options: {
  status?: "upcoming" | "past";
  type?: string;
  isAuthenticated?: boolean;
  page?: number;
  limit?: number;
} = {}): Promise<{ events: EventCard[]; total: number }> {
  const supabase = await createClient();
  const { status, type, isAuthenticated = false, page = 1, limit = 12 } = options;
  const offset = (page - 1) * limit;
  const now = new Date().toISOString();

  let query = supabase
    .from("events")
    .select(
      "id, slug, title, type, status, cover_url, starts_at, ends_at, location, is_members_only, organizer",
      { count: "exact" },
    )
    .range(offset, offset + limit - 1);

  if (!isAuthenticated) query = query.eq("is_members_only", false);
  if (type) query = query.eq("type", type);

  if (status === "upcoming") {
    query = query
      .gte("starts_at", now)
      .order("starts_at", { ascending: true });
  } else {
    query = query
      .lt("starts_at", now)
      .order("starts_at", { ascending: false });
  }

  const { data, count, error } = await query as {
    data: EventCard[] | null;
    count: number | null;
    error: unknown;
  };

  if (error || !data) return { events: [], total: 0 };
  return { events: data, total: count ?? 0 };
}

/** Détail d'un événement par slug */
export async function getEventBySlug(
  slug: string,
  isAuthenticated = false,
): Promise<Event | null> {
  const supabase = await createClient();

  let query = supabase
    .from("events")
    .select("*")
    .eq("slug", slug);

  if (!isAuthenticated) query = query.eq("is_members_only", false);

  const { data, error } = await query.single() as {
    data: EventRow | null;
    error: unknown;
  };

  if (error || !data) return null;
  return data;
}

/** Stats : nombre total d'événements organisés */
export async function getEventCount(): Promise<number> {
  const supabase = await createClient();
  const { count } = await supabase
    .from("events")
    .select("id", { count: "exact", head: true }) as { count: number | null; error: unknown };
  return count ?? 0;
}
