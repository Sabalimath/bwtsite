import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { createMiddlewareClient } from "@/lib/supabase/middleware";
import type { Database, UserRole } from "@/types/database";

type ProfileRow = Database["public"]["Tables"]["profiles"]["Row"];

/**
 * Configuration des routes protégées.
 * Chaque entrée définit un pattern de route et le rôle minimum requis.
 */
const PROTECTED_ROUTES: Array<{
  pattern: RegExp;
  minRole: UserRole;
  redirectTo: string;
}> = [
  {
    // Espace membre — rôle minimum : member
    pattern: /^\/espace-membre(\/.*)?$/,
    minRole: "member",
    redirectTo: "/connexion",
  },
  {
    // Espace admin — rôle minimum : moderator
    pattern: /^\/admin(\/.*)?$/,
    minRole: "moderator",
    redirectTo: "/connexion",
  },
];

/** Hiérarchie des rôles pour la comparaison */
const ROLE_HIERARCHY: Record<UserRole, number> = {
  member: 1,
  moderator: 2,
  super_admin: 3,
};

function hasRequiredRole(userRole: UserRole, minRole: UserRole): boolean {
  return (ROLE_HIERARCHY[userRole] ?? 0) >= (ROLE_HIERARCHY[minRole] ?? 0);
}

export async function proxy(request: NextRequest) {
  const response = NextResponse.next({ request });
  const supabase = createMiddlewareClient(request, response);

  // Rafraîchir la session (obligatoire pour @supabase/ssr)
  const {
    data: { session },
  } = await supabase.auth.getSession();

  const pathname = request.nextUrl.pathname;

  // Vérifier si la route est protégée
  const matchedRoute = PROTECTED_ROUTES.find(({ pattern }) =>
    pattern.test(pathname),
  );

  if (!matchedRoute) {
    // Route publique — pas de vérification
    return response;
  }

  // Route protégée mais pas de session
  if (!session) {
    const url = request.nextUrl.clone();
    url.pathname = matchedRoute.redirectTo;
    url.searchParams.set("returnUrl", pathname);
    return NextResponse.redirect(url);
  }

  // Récupérer le rôle de l'utilisatrice
  const { data: profile } = await supabase
    .from("profiles")
    .select("role, is_active")
    .eq("id", session.user.id)
    .single() as { data: Pick<ProfileRow, "role" | "is_active"> | null; error: unknown };

  // Profil introuvable ou compte désactivé
  if (!profile || !profile.is_active) {
    await supabase.auth.signOut();
    const url = request.nextUrl.clone();
    url.pathname = "/connexion";
    return NextResponse.redirect(url);
  }

  // Rôle insuffisant
  if (!hasRequiredRole(profile.role, matchedRoute.minRole)) {
    // Admin qui essaie d'accéder à super_admin → 403
    if (pathname.startsWith("/admin")) {
      const url = request.nextUrl.clone();
      url.pathname = "/admin";
      return NextResponse.redirect(url);
    }
    // Membre qui essaie d'accéder à admin → redirect connexion
    const url = request.nextUrl.clone();
    url.pathname = "/connexion";
    return NextResponse.redirect(url);
  }

  // Rediriger une membre déjà connectée depuis /connexion
  if (pathname === "/connexion" && session) {
    const url = request.nextUrl.clone();
    const returnUrl = request.nextUrl.searchParams.get("returnUrl");
    url.pathname = returnUrl ?? "/espace-membre/tableau-de-bord";
    return NextResponse.redirect(url);
  }

  return response;
}

export const config = {
  matcher: [
    /*
     * Exclure les fichiers statiques Next.js et les routes API internes.
     * Appliquer le middleware à toutes les autres routes.
     */
    "/((?!_next/static|_next/image|favicon.ico|api/|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
