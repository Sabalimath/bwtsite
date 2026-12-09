"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod";
import type { ActionResult } from "@/lib/actions/auth";

const asInsert = (v: unknown): never => v as never;

// ── Schémas ──────────────────────────────────────────────────

const updateEmailSchema = z.object({
  email: z.string().email("Adresse email invalide").toLowerCase().trim(),
});

const updatePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Mot de passe actuel requis"),
    newPassword: z
      .string()
      .min(8, "Minimum 8 caractères")
      .regex(/[A-Z]/, "Au moins une majuscule")
      .regex(/[a-z]/, "Au moins une minuscule")
      .regex(/[0-9]/, "Au moins un chiffre"),
    confirmPassword: z.string(),
  })
  .refine((d) => d.newPassword === d.confirmPassword, {
    message: "Les mots de passe ne correspondent pas.",
    path: ["confirmPassword"],
  });

const notificationPrefsSchema = z.object({
  notify_new_opportunities: z.boolean(),
  notify_new_events:        z.boolean(),
  notify_bwt_news:          z.boolean(),
  notify_saved_deadlines:   z.boolean(),
});

// ── UPDATE EMAIL ──────────────────────────────────────────────

export async function updateEmail(
  _prevState: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const raw = { email: formData.get("email") };
  const parsed = updateEmailSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      success: false,
      error: "Adresse email invalide.",
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({ email: parsed.data.email });

  if (error) {
    return { success: false, error: "Impossible de mettre à jour l'email. Vérifiez votre adresse." };
  }

  return {
    success: true,
    message: "Un email de confirmation a été envoyé à votre nouvelle adresse. Cliquez sur le lien pour valider le changement.",
  };
}

// ── UPDATE PASSWORD ───────────────────────────────────────────

export async function updatePassword(
  _prevState: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const raw = {
    currentPassword: formData.get("currentPassword"),
    newPassword:     formData.get("newPassword"),
    confirmPassword: formData.get("confirmPassword"),
  };

  const parsed = updatePasswordSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      success: false,
      error: "Données invalides.",
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  const supabase = await createClient();

  // Vérifier le mot de passe actuel
  const { data: { user } } = await supabase.auth.getUser();
  if (!user?.email) return { success: false, error: "Non authentifiée." };

  const { error: signInError } = await supabase.auth.signInWithPassword({
    email:    user.email,
    password: parsed.data.currentPassword,
  });

  if (signInError) {
    return { success: false, error: "Mot de passe actuel incorrect." };
  }

  const { error } = await supabase.auth.updateUser({ password: parsed.data.newPassword });
  if (error) return { success: false, error: "Impossible de modifier le mot de passe." };

  return { success: true, message: "Mot de passe mis à jour avec succès." };
}

// ── UPDATE NOTIFICATION PREFS ─────────────────────────────────

export async function updateNotificationPrefs(
  _prevState: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const supabase = await createClient();
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) return { success: false, error: "Non authentifiée." };

  const raw = {
    notify_new_opportunities: formData.get("notify_new_opportunities") === "on",
    notify_new_events:        formData.get("notify_new_events")        === "on",
    notify_bwt_news:          formData.get("notify_bwt_news")          === "on",
    notify_saved_deadlines:   formData.get("notify_saved_deadlines")   === "on",
  };

  const parsed = notificationPrefsSchema.safeParse(raw);
  if (!parsed.success) return { success: false, error: "Données invalides." };

  const { error } = await supabase
    .from("notification_preferences")
    .upsert(asInsert({ profile_id: session.user.id, ...parsed.data }));

  if (error) return { success: false, error: "Erreur lors de la sauvegarde." };

  revalidatePath("/espace-membre/parametres/notifications");
  return { success: true, message: "Préférences de notifications mises à jour." };
}

// ── DEACTIVATE ACCOUNT ────────────────────────────────────────

export async function deactivateAccount(): Promise<ActionResult> {
  const supabase = await createClient();
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) return { success: false, error: "Non authentifiée." };

  const { error } = await supabase
    .from("profiles")
    .update(asInsert({ is_active: false }))
    .eq("id", session.user.id);

  if (error) return { success: false, error: "Impossible de désactiver le compte." };

  await supabase.auth.signOut();
  redirect("/connexion");
}
