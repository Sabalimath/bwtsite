"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import {
  profileBasicSchema,
  profileLocationSchema,
  profileProfessionalSchema,
  profileLinksSchema,
  profilePrivacySchema,
  projectSchema,
} from "@/lib/validations/profile";
import type { ActionResult } from "@/lib/actions/auth";

/**
 * Cast utilitaire pour contourner le typage `never` des types Supabase manuels.
 * Les types sont définis manuellement et ne sont pas auto-générés par la CLI Supabase.
 * Les méthodes .update() et .insert() reçoivent un type `never` car les types Row/Insert
 * manuels sont incomplets. Ce helper sera supprimé après `supabase gen types typescript`.
 */
const asInsert = (v: unknown): never => v as never;

// ── Helpers ──────────────────────────────────────────────────

async function getAuthenticatedUser() {
  const supabase = await createClient();
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) return { supabase, userId: null };
  return { supabase, userId: session.user.id };
}

function revalidateProfilePaths(slug?: string) {
  revalidatePath("/espace-membre/profil");
  revalidatePath("/espace-membre/tableau-de-bord");
  if (slug) {
    revalidatePath(`/membres/${slug}`);
    revalidatePath("/membres");
  }
}

// ── UPDATE BASIC ──────────────────────────────────────────────

export async function updateProfileBasic(
  _prevState: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const { supabase, userId } = await getAuthenticatedUser();
  if (!userId) return { success: false, error: "Non authentifiée." };

  const raw = {
    first_name: formData.get("first_name"),
    last_name:  formData.get("last_name"),
    title:      formData.get("title") || undefined,
    bio:        formData.get("bio")   || undefined,
    avatar_url: formData.get("avatar_url") || undefined,
  };

  const parsed = profileBasicSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      success: false,
      error: "Données invalides.",
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  const { error } = await supabase
    .from("profiles")
    .update(asInsert({
      first_name: parsed.data.first_name,
      last_name:  parsed.data.last_name,
      title:      parsed.data.title ?? null,
      bio:        parsed.data.bio ?? null,
      avatar_url: parsed.data.avatar_url ?? null,
    }))
    .eq("id", userId);

  if (error) return { success: false, error: "Erreur lors de la sauvegarde." };

  revalidateProfilePaths();
  return { success: true, message: "Informations mises à jour." };
}

// ── UPDATE LOCATION ───────────────────────────────────────────

export async function updateProfileLocation(
  _prevState: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const { supabase, userId } = await getAuthenticatedUser();
  if (!userId) return { success: false, error: "Non authentifiée." };

  const raw = {
    country: formData.get("country") || undefined,
    city:    formData.get("city")    || undefined,
  };

  const parsed = profileLocationSchema.safeParse(raw);
  if (!parsed.success) {
    return { success: false, error: "Données invalides." };
  }

  const { error } = await supabase
    .from("profiles")
    .update(asInsert({
      country: parsed.data.country ?? null,
      city:    parsed.data.city    ?? null,
    }))
    .eq("id", userId);

  if (error) return { success: false, error: "Erreur lors de la sauvegarde." };

  revalidateProfilePaths();
  return { success: true, message: "Localisation mise à jour." };
}

// ── UPDATE PROFESSIONAL ───────────────────────────────────────

export async function updateProfileProfessional(
  _prevState: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const { supabase, userId } = await getAuthenticatedUser();
  if (!userId) return { success: false, error: "Non authentifiée." };

  const domainsRaw = formData.getAll("domains");
  const skillsRaw  = formData.getAll("skills");

  const raw = {
    domains:          domainsRaw.filter(Boolean) as string[],
    skills:           skillsRaw.filter(Boolean) as string[],
    experience_level: formData.get("experience_level") || undefined,
    is_available:     formData.get("is_available") === "on",
  };

  const parsed = profileProfessionalSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      success: false,
      error: "Données invalides.",
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  const { error } = await supabase
    .from("profiles")
    .update(asInsert({
      domains:          parsed.data.domains,
      skills:           parsed.data.skills,
      experience_level: parsed.data.experience_level ?? null,
      is_available:     parsed.data.is_available,
    }))
    .eq("id", userId);

  if (error) return { success: false, error: "Erreur lors de la sauvegarde." };

  revalidateProfilePaths();
  return { success: true, message: "Profil professionnel mis à jour." };
}

// ── UPDATE LINKS ──────────────────────────────────────────────

export async function updateProfileLinks(
  _prevState: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const { supabase, userId } = await getAuthenticatedUser();
  if (!userId) return { success: false, error: "Non authentifiée." };

  const raw = {
    linkedin_url:    formData.get("linkedin_url")    || undefined,
    github_url:      formData.get("github_url")      || undefined,
    portfolio_url:   formData.get("portfolio_url")   || undefined,
    twitter_url:     formData.get("twitter_url")     || undefined,
    other_url:       formData.get("other_url")       || undefined,
    other_url_label: formData.get("other_url_label") || undefined,
  };

  const parsed = profileLinksSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      success: false,
      error: "Données invalides.",
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  const { error } = await supabase
    .from("profiles")
    .update(asInsert({
      linkedin_url:    parsed.data.linkedin_url    || null,
      github_url:      parsed.data.github_url      || null,
      portfolio_url:   parsed.data.portfolio_url   || null,
      twitter_url:     parsed.data.twitter_url     || null,
      other_url:       parsed.data.other_url       || null,
      other_url_label: parsed.data.other_url_label || null,
    }))
    .eq("id", userId);

  if (error) return { success: false, error: "Erreur lors de la sauvegarde." };

  revalidateProfilePaths();
  return { success: true, message: "Liens mis à jour." };
}

// ── UPDATE PRIVACY ────────────────────────────────────────────

export async function updateProfilePrivacy(
  _prevState: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const { supabase, userId } = await getAuthenticatedUser();
  if (!userId) return { success: false, error: "Non authentifiée." };

  const raw = {
    is_public_profile:  formData.get("is_public_profile")  === "on",
    show_full_name:     formData.get("show_full_name")     === "on",
    show_city:          formData.get("show_city")          === "on",
    show_email:         formData.get("show_email")         === "on",
    show_availability:  formData.get("show_availability")  === "on",
    allow_contact_form: formData.get("allow_contact_form") === "on",
    allow_featured:     formData.get("allow_featured")     === "on",
  };

  const parsed = profilePrivacySchema.safeParse(raw);
  if (!parsed.success) {
    return { success: false, error: "Données invalides." };
  }

  const { error } = await supabase
    .from("profiles")
    .update(asInsert(parsed.data))
    .eq("id", userId);

  if (error) return { success: false, error: "Erreur lors de la sauvegarde." };

  revalidateProfilePaths();
  return { success: true, message: "Paramètres de confidentialité mis à jour." };
}

// ── UPSERT PROJECT ────────────────────────────────────────────

export async function upsertProject(
  _prevState: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const { supabase, userId } = await getAuthenticatedUser();
  if (!userId) return { success: false, error: "Non authentifiée." };

  const projectId = formData.get("project_id") as string | null;

  const raw = {
    title:       formData.get("title"),
    description: formData.get("description") || undefined,
    url:         formData.get("url")         || undefined,
    sort_order:  Number(formData.get("sort_order") ?? 0),
  };

  const parsed = projectSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      success: false,
      error: "Données invalides.",
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  if (projectId) {
    const { error } = await supabase
      .from("projects")
      .update(asInsert({
        title:       parsed.data.title,
        description: parsed.data.description ?? null,
        url:         parsed.data.url         ?? null,
        sort_order:  parsed.data.sort_order,
      }))
      .eq("id", projectId)
      .eq("profile_id", userId);

    if (error) return { success: false, error: "Erreur lors de la mise à jour." };
  } else {
    const { error } = await supabase
      .from("projects")
      .insert(asInsert({
        profile_id:  userId,
        title:       parsed.data.title,
        description: parsed.data.description ?? null,
        url:         parsed.data.url         ?? null,
        sort_order:  parsed.data.sort_order,
      }));

    if (error) {
      if (error.message.includes("Maximum 5 projects")) {
        return { success: false, error: "Vous avez atteint la limite de 5 projets." };
      }
      return { success: false, error: "Erreur lors de l'ajout du projet." };
    }
  }

  revalidatePath("/espace-membre/profil");
  return { success: true, message: projectId ? "Projet mis à jour." : "Projet ajouté." };
}

// ── DELETE PROJECT ────────────────────────────────────────────

export async function deleteProject(projectId: string): Promise<ActionResult> {
  const { supabase, userId } = await getAuthenticatedUser();
  if (!userId) return { success: false, error: "Non authentifiée." };

  const { error } = await supabase
    .from("projects")
    .delete()
    .eq("id", projectId)
    .eq("profile_id", userId);

  if (error) return { success: false, error: "Erreur lors de la suppression." };

  revalidatePath("/espace-membre/profil");
  return { success: true, message: "Projet supprimé." };
}
