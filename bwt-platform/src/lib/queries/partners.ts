import { createClient } from "@/lib/supabase/server";
import type { Partner } from "@/types/models";

export async function getActivePartners(): Promise<Partner[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("partners")
    .select("*")
    .eq("is_active", true)
    .order("sort_order", { ascending: true }) as {
    data: Partner[] | null;
    error: unknown;
  };

  if (error || !data) return [];
  return data;
}
