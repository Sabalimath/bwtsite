import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import type { Database } from "@/types/database";

type CookieEntry = { name: string; value: string; options?: Record<string, unknown> };

/**
 * Client Supabase côté serveur (Server Components, Server Actions, Route Handlers).
 * Lit et écrit les cookies de session via next/headers.
 *
 * À appeler à l'intérieur d'une fonction async — cookies() est async en Next.js 15+.
 */
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient<Database>(
    process.env["NEXT_PUBLIC_SUPABASE_URL"]!,
    process.env["NEXT_PUBLIC_SUPABASE_ANON_KEY"]!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet: CookieEntry[]) {
          try {
            cookiesToSet.forEach(({ name, value, options }) => {
              cookieStore.set(name, value, options);
            });
          } catch {
            // setAll peut échouer dans les Server Components en lecture seule.
            // Ignoré — les cookies seront mis à jour par le middleware.
          }
        },
      },
    },
  );
}
