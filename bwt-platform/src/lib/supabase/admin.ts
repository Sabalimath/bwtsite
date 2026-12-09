import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/types/database";

/**
 * Client Supabase avec le service role key.
 * Contourne les politiques RLS — À UTILISER UNIQUEMENT CÔTÉ SERVEUR.
 *
 * Usage légitime : validation de candidature, création d'utilisateur,
 * opérations administratives sans contexte d'authentification utilisateur.
 *
 * NE JAMAIS importer ce fichier dans un Client Component.
 */
export function createAdminClient() {
  const supabaseUrl = process.env["NEXT_PUBLIC_SUPABASE_URL"];
  const serviceRoleKey = process.env["SUPABASE_SERVICE_ROLE_KEY"];

  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error(
      "NEXT_PUBLIC_SUPABASE_URL et SUPABASE_SERVICE_ROLE_KEY sont requis",
    );
  }

  return createClient<Database>(supabaseUrl, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
