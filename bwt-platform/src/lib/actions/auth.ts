"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import {
  loginSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  activateAccountSchema,
} from "@/lib/validations/auth";
import type { Database } from "@/types/database";

type ProfileRow = Database["public"]["Tables"]["profiles"]["Row"];

// ── Types retour des actions ──────────────────────────────────

export type ActionResult =
  | { success: true; message?: string }
  | { success: false; error: string; fieldErrors?: Record<string, string[]> };

// ── LOGIN ─────────────────────────────────────────────────────

/**
 * React 19 useActionState attend : (prevState, payload) => newState
 * Le premier argument est l'état précédent (ignoré ici).
 */
export async function login(
  _prevState: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const raw = {
    email:      formData.get("email"),
    password:   formData.get("password"),
    rememberMe: formData.get("rememberMe") === "on",
  };

  const parsed = loginSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      success: false,
      error: "Données invalides",
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email:    parsed.data.email,
    password: parsed.data.password,
  });

  if (error) {
    return {
      success: false,
      error: "Email ou mot de passe incorrect.",
    };
  }

  redirect("/espace-membre/tableau-de-bord");
}

// ── LOGOUT ────────────────────────────────────────────────────

export async function logout(): Promise<void> {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/connexion");
}

// ── MOT DE PASSE OUBLIÉ ───────────────────────────────────────

export async function requestPasswordReset(
  _prevState: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const raw = { email: formData.get("email") };

  const parsed = forgotPasswordSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      success: false,
      error: "Adresse email invalide",
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  const supabase = await createClient();
  const siteUrl  = process.env["NEXT_PUBLIC_SITE_URL"] ?? "http://localhost:3000";

  const { error } = await supabase.auth.resetPasswordForEmail(
    parsed.data.email,
    { redirectTo: `${siteUrl}/reinitialiser-mot-de-passe` },
  );

  if (error) {
    console.error("[auth] resetPasswordForEmail error:", error.message);
  }

  return {
    success: true,
    message:
      "Si cette adresse email est associée à un compte BWT, vous recevrez un email avec les instructions.",
  };
}

// ── RÉINITIALISATION MOT DE PASSE ────────────────────────────

export async function resetPassword(
  _prevState: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const raw = {
    password:        formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  };

  const parsed = resetPasswordSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      success: false,
      error: "Données invalides",
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({
    password: parsed.data.password,
  });

  if (error) {
    return {
      success: false,
      error: "Impossible de réinitialiser le mot de passe. Le lien a peut-être expiré.",
    };
  }

  return { success: true, message: "Mot de passe mis à jour avec succès." };
}

// ── ACTIVATION DU COMPTE ─────────────────────────────────────

export async function activateAccount(
  _prevState: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const raw = {
    password:        formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  };

  const parsed = activateAccountSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      success: false,
      error: "Données invalides",
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({
    password: parsed.data.password,
  });

  if (error) {
    return {
      success: false,
      error: "Impossible d'activer le compte. Le lien a peut-être expiré.",
    };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    /**
     * NOTE: Le type `update()` retourne `never` ici car les types DB
     * sont définis manuellement (non auto-générés par Supabase CLI).
     * Ce cast sera supprimé après `supabase gen types typescript`.
     */
    const updateQuery = supabase.from("profiles").update(
      // @ts-expect-error — Types manuels incomplets, sera corrigé par supabase gen types
      { last_seen_at: new Date().toISOString() },
    ).eq("id", user.id);
    await updateQuery;
  }

  return {
    success: true,
    message: "Votre compte est activé. Bienvenue dans la communauté BWT !",
  };
}
