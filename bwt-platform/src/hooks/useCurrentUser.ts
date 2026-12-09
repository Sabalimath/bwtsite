"use client";

import { useState, useEffect, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Database, UserRole } from "@/types/database";

type ProfileSelect = Pick<
  Database["public"]["Tables"]["profiles"]["Row"],
  "role" | "first_name" | "last_name" | "avatar_url" | "slug" | "is_active"
>;

type CurrentUserState = {
  /** ID Supabase Auth de l'utilisatrice */
  id: string | null;
  /** Email Supabase Auth */
  email: string | null;
  /** Rôle BWT */
  role: UserRole | null;
  /** Prénom (depuis le profil) */
  firstName: string | null;
  /** Nom (depuis le profil) */
  lastName: string | null;
  /** URL de l'avatar */
  avatarUrl: string | null;
  /** Slug du profil */
  slug: string | null;
  /** Vrai si l'utilisatrice est connectée */
  isAuthenticated: boolean;
  /** Vrai si le chargement initial est en cours */
  isLoading: boolean;
  /** Vrai si l'utilisatrice est admin (moderator ou super_admin) */
  isAdmin: boolean;
  /** Vrai si l'utilisatrice est super_admin */
  isSuperAdmin: boolean;
};

const initialState: CurrentUserState = {
  id:              null,
  email:           null,
  role:            null,
  firstName:       null,
  lastName:        null,
  avatarUrl:       null,
  slug:            null,
  isAuthenticated: false,
  isLoading:       true,
  isAdmin:         false,
  isSuperAdmin:    false,
};

/**
 * Hook client-side pour accéder à l'utilisatrice connectée.
 *
 * Usage dans les Client Components nécessitant les informations
 * de session (avatar dans le header, vérifications de rôle UI, etc.).
 *
 * Pour les Server Components, utiliser createClient() directement.
 */
export function useCurrentUser(): CurrentUserState {
  const [state, setState] = useState<CurrentUserState>(initialState);

  const fetchUser = useCallback(async () => {
    const supabase = createClient();

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        setState({ ...initialState, isLoading: false });
        return;
      }

      // Récupérer les données du profil
      const { data: profile } = await supabase
        .from("profiles")
        .select("role, first_name, last_name, avatar_url, slug, is_active")
        .eq("id", user.id)
        .single() as { data: ProfileSelect | null; error: unknown };

      if (!profile || !profile.is_active) {
        await supabase.auth.signOut();
        setState({ ...initialState, isLoading: false });
        return;
      }

      const role = profile.role as UserRole;

      setState({
        id:              user.id,
        email:           user.email ?? null,
        role,
        firstName:       profile.first_name,
        lastName:        profile.last_name,
        avatarUrl:       profile.avatar_url,
        slug:            profile.slug,
        isAuthenticated: true,
        isLoading:       false,
        isAdmin:         role === "moderator" || role === "super_admin",
        isSuperAdmin:    role === "super_admin",
      });
    } catch {
      setState({ ...initialState, isLoading: false });
    }
  }, []);

  useEffect(() => {
    void fetchUser();

    // Écouter les changements de session (connexion / déconnexion)
    const supabase = createClient();
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_IN" || event === "TOKEN_REFRESHED") {
        void fetchUser();
      }
      if (event === "SIGNED_OUT") {
        setState({ ...initialState, isLoading: false });
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [fetchUser]);

  return state;
}
