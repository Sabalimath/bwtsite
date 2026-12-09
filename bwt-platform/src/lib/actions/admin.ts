"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import type { ActionResult } from "@/lib/actions/auth";
import type { CandidatureStatus, UserRole } from "@/types/database";

const asInsert = (v: unknown): never => v as never;

// ── Helpers ──────────────────────────────────────────────────

async function getAdminUser() {
  const supabase = await createClient();
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) return { supabase, userId: null };
  return { supabase, userId: session.user.id };
}

// ── CANDIDATURES ─────────────────────────────────────────────

export async function processCandidature(
  candidatureId: string,
  action: "approve" | "reject" | "on_hold",
  options?: { rejectionMessage?: string; internalNote?: string },
): Promise<ActionResult> {
  const { supabase, userId } = await getAdminUser();
  if (!userId) return { success: false, error: "Non authentifiée." };

  const statusMap: Record<typeof action, CandidatureStatus> = {
    approve: "approved",
    reject:  "rejected",
    on_hold: "on_hold",
  };

  const { error: updateError } = await supabase
    .from("candidatures")
    .update(asInsert({
      status:       statusMap[action],
      processed_by: userId,
      processed_at: new Date().toISOString(),
      ...(options?.internalNote && { internal_note: options.internalNote }),
    }))
    .eq("id", candidatureId);

  if (updateError) return { success: false, error: "Erreur lors du traitement de la candidature." };

  // Si approuvé : créer le compte via Supabase Auth Admin
  if (action === "approve") {
    const { data: candidature } = await supabase
      .from("candidatures")
      .select("email, first_name, last_name")
      .eq("id", candidatureId)
      .single() as { data: { email: string; first_name: string; last_name: string } | null; error: unknown };

    if (candidature) {
      const adminSupabase = createAdminClient();
      const { error: inviteError } = await adminSupabase.auth.admin.inviteUserByEmail(
        candidature.email,
        {
          data: {
            first_name: candidature.first_name,
            last_name:  candidature.last_name,
          },
          redirectTo: `${process.env["NEXT_PUBLIC_SITE_URL"] ?? "http://localhost:3000"}/activation`,
        },
      );

      if (inviteError) {
        // Annuler la validation si l'invitation échoue
        await supabase
          .from("candidatures")
          .update(asInsert({ status: "pending", processed_by: null, processed_at: null }))
          .eq("id", candidatureId);
        return { success: false, error: `Erreur lors de l'envoi de l'invitation : ${inviteError.message}` };
      }
    }
  }

  revalidatePath("/admin/candidatures");
  revalidatePath(`/admin/candidatures/${candidatureId}`);
  revalidatePath("/admin");

  const messages = {
    approve: "Candidature validée. Email d'invitation envoyé.",
    reject:  "Candidature rejetée.",
    on_hold: "Candidature mise en attente.",
  };

  return { success: true, message: messages[action] };
}

export async function addCandidatureNote(
  candidatureId: string,
  content: string,
): Promise<ActionResult> {
  const { supabase, userId } = await getAdminUser();
  if (!userId) return { success: false, error: "Non authentifiée." };
  if (!content.trim()) return { success: false, error: "La note ne peut pas être vide." };

  const { error } = await supabase
    .from("candidature_notes")
    .insert(asInsert({ candidature_id: candidatureId, author_id: userId, content: content.trim() }));

  if (error) return { success: false, error: "Erreur lors de l'ajout de la note." };

  revalidatePath(`/admin/candidatures/${candidatureId}`);
  return { success: true, message: "Note ajoutée." };
}

// ── MEMBRES ──────────────────────────────────────────────────

export async function updateMemberStatus(
  memberId: string,
  isActive: boolean,
): Promise<ActionResult> {
  const { supabase, userId } = await getAdminUser();
  if (!userId) return { success: false, error: "Non authentifiée." };

  const { error } = await supabase
    .from("profiles")
    .update(asInsert({ is_active: isActive }))
    .eq("id", memberId);

  if (error) return { success: false, error: "Erreur lors de la mise à jour du statut." };

  revalidatePath("/admin/membres");
  revalidatePath(`/admin/membres/${memberId}`);
  return {
    success: true,
    message: isActive ? "Compte réactivé." : "Compte désactivé.",
  };
}

export async function updateMemberRole(
  memberId: string,
  role: UserRole,
): Promise<ActionResult> {
  const { supabase, userId } = await getAdminUser();
  if (!userId) return { success: false, error: "Non authentifiée." };
  if (memberId === userId) return { success: false, error: "Vous ne pouvez pas modifier votre propre rôle." };

  const { error } = await supabase
    .from("profiles")
    .update(asInsert({ role }))
    .eq("id", memberId);

  if (error) return { success: false, error: "Erreur lors du changement de rôle." };

  revalidatePath("/admin/membres");
  revalidatePath("/admin/roles");
  return { success: true, message: `Rôle mis à jour : ${role}.` };
}

// ── OPPORTUNITÉS ─────────────────────────────────────────────

export async function createOpportunity(
  _prevState: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const { supabase, userId } = await getAdminUser();
  if (!userId) return { success: false, error: "Non authentifiée." };

  const title    = (formData.get("title") as string)?.trim();
  const type     = formData.get("type") as string;
  const org      = (formData.get("organization") as string)?.trim();
  const desc     = (formData.get("description") as string)?.trim();
  const location = (formData.get("location") as string)?.trim() || null;
  const isRemote = formData.get("is_remote") === "on";
  const deadline = formData.get("deadline") as string;
  const extUrl   = (formData.get("external_url") as string)?.trim();
  const tagsRaw  = (formData.get("tags") as string)?.trim();
  const tags     = tagsRaw ? tagsRaw.split(",").map((t) => t.trim()).filter(Boolean) : [];
  const isFeatured    = formData.get("is_featured")    === "on";
  const isMembersOnly = formData.get("is_members_only") === "on";

  if (!title || !type || !org || !desc || !deadline || !extUrl) {
    return { success: false, error: "Tous les champs obligatoires doivent être remplis." };
  }

  // Générer un slug unique
  const baseSlug = title.toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const slug = `${baseSlug}-${Date.now().toString(36)}`;

  const { error } = await supabase
    .from("opportunities")
    .insert(asInsert({
      title, slug, type, organization: org, description: desc,
      location, is_remote: isRemote, deadline, external_url: extUrl,
      tags, is_featured: isFeatured, is_members_only: isMembersOnly,
      created_by: userId,
    }));

  if (error) return { success: false, error: "Erreur lors de la création de l'opportunité." };

  revalidatePath("/admin/opportunites");
  revalidatePath("/opportunites");
  return { success: true, message: "Opportunité créée et publiée." };
}

export async function updateOpportunity(
  opportunityId: string,
  _prevState: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const { supabase } = await getAdminUser();

  const title    = (formData.get("title") as string)?.trim();
  const type     = formData.get("type") as string;
  const org      = (formData.get("organization") as string)?.trim();
  const desc     = (formData.get("description") as string)?.trim();
  const location = (formData.get("location") as string)?.trim() || null;
  const isRemote = formData.get("is_remote") === "on";
  const deadline = formData.get("deadline") as string;
  const extUrl   = (formData.get("external_url") as string)?.trim();
  const tagsRaw  = (formData.get("tags") as string)?.trim();
  const tags     = tagsRaw ? tagsRaw.split(",").map((t) => t.trim()).filter(Boolean) : [];
  const isFeatured    = formData.get("is_featured")    === "on";
  const isMembersOnly = formData.get("is_members_only") === "on";

  const { error } = await supabase
    .from("opportunities")
    .update(asInsert({
      title, type, organization: org, description: desc,
      location, is_remote: isRemote, deadline, external_url: extUrl,
      tags, is_featured: isFeatured, is_members_only: isMembersOnly,
    }))
    .eq("id", opportunityId);

  if (error) return { success: false, error: "Erreur lors de la mise à jour." };

  revalidatePath("/admin/opportunites");
  revalidatePath("/opportunites");
  return { success: true, message: "Opportunité mise à jour." };
}

export async function deleteOpportunity(opportunityId: string): Promise<ActionResult> {
  const { supabase } = await getAdminUser();
  const { error } = await supabase.from("opportunities").delete().eq("id", opportunityId);
  if (error) return { success: false, error: "Erreur lors de la suppression." };
  revalidatePath("/admin/opportunites");
  revalidatePath("/opportunites");
  return { success: true, message: "Opportunité supprimée." };
}

// ── ÉVÉNEMENTS ───────────────────────────────────────────────

export async function createEvent(
  _prevState: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const { supabase, userId } = await getAdminUser();
  if (!userId) return { success: false, error: "Non authentifiée." };

  const title    = (formData.get("title") as string)?.trim();
  const type     = formData.get("type") as string;
  const desc     = (formData.get("description") as string)?.trim();
  const startsAt = formData.get("starts_at") as string;
  const endsAt   = (formData.get("ends_at") as string) || null;
  const location = (formData.get("location") as string)?.trim() || null;
  const regUrl   = (formData.get("registration_url") as string)?.trim() || null;
  const organizer = (formData.get("organizer") as string)?.trim() || null;
  const isMembersOnly = formData.get("is_members_only") === "on";

  if (!title || !type || !desc || !startsAt) {
    return { success: false, error: "Tous les champs obligatoires doivent être remplis." };
  }

  const baseSlug = title.toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const slug = `${baseSlug}-${Date.now().toString(36)}`;

  const { error } = await supabase
    .from("events")
    .insert(asInsert({
      title, slug, type, description: desc, starts_at: startsAt,
      ends_at: endsAt, location, registration_url: regUrl,
      organizer, is_members_only: isMembersOnly, created_by: userId,
    }));

  if (error) return { success: false, error: "Erreur lors de la création de l'événement." };

  revalidatePath("/admin/evenements");
  revalidatePath("/evenements");
  return { success: true, message: "Événement créé." };
}

export async function updateEvent(
  eventId: string,
  _prevState: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const { supabase } = await getAdminUser();

  const title    = (formData.get("title") as string)?.trim();
  const type     = formData.get("type") as string;
  const desc     = (formData.get("description") as string)?.trim();
  const startsAt = formData.get("starts_at") as string;
  const endsAt   = (formData.get("ends_at") as string) || null;
  const location = (formData.get("location") as string)?.trim() || null;
  const regUrl   = (formData.get("registration_url") as string)?.trim() || null;
  const organizer = (formData.get("organizer") as string)?.trim() || null;
  const status   = formData.get("status") as string || "upcoming";
  const isMembersOnly = formData.get("is_members_only") === "on";

  const { error } = await supabase
    .from("events")
    .update(asInsert({
      title, type, description: desc, starts_at: startsAt,
      ends_at: endsAt, location, registration_url: regUrl,
      organizer, status, is_members_only: isMembersOnly,
    }))
    .eq("id", eventId);

  if (error) return { success: false, error: "Erreur lors de la mise à jour." };

  revalidatePath("/admin/evenements");
  revalidatePath("/evenements");
  return { success: true, message: "Événement mis à jour." };
}

// ── ARTICLES ─────────────────────────────────────────────────

export async function createArticle(
  _prevState: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const { supabase, userId } = await getAdminUser();
  if (!userId) return { success: false, error: "Non authentifiée." };

  const title   = (formData.get("title") as string)?.trim();
  const type    = formData.get("type") as string;
  const content = (formData.get("content") as string)?.trim();
  const excerpt = (formData.get("excerpt") as string)?.trim() || null;
  const tagsRaw = (formData.get("tags") as string)?.trim();
  const tags    = tagsRaw ? tagsRaw.split(",").map((t) => t.trim()).filter(Boolean) : [];
  const status  = formData.get("action") === "publish" ? "published" : "draft";
  const publishedAt = status === "published" ? new Date().toISOString() : null;

  if (!title || !type || !content) {
    return { success: false, error: "Titre, type et contenu sont obligatoires." };
  }

  const baseSlug = title.toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const slug = `${baseSlug}-${Date.now().toString(36)}`;

  const { error } = await supabase
    .from("articles")
    .insert(asInsert({
      title, slug, type, content, excerpt, tags,
      status, published_at: publishedAt, author_id: userId,
    }));

  if (error) return { success: false, error: "Erreur lors de la création de l'article." };

  revalidatePath("/admin/actualites");
  revalidatePath("/actualites");
  return {
    success: true,
    message: status === "published" ? "Article publié." : "Article enregistré en brouillon.",
  };
}

export async function updateArticle(
  articleId: string,
  _prevState: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const { supabase } = await getAdminUser();

  const title   = (formData.get("title") as string)?.trim();
  const type    = formData.get("type") as string;
  const content = (formData.get("content") as string)?.trim();
  const excerpt = (formData.get("excerpt") as string)?.trim() || null;
  const tagsRaw = (formData.get("tags") as string)?.trim();
  const tags    = tagsRaw ? tagsRaw.split(",").map((t) => t.trim()).filter(Boolean) : [];
  const action  = formData.get("action");
  const status  = action === "publish" ? "published" : action === "unpublish" ? "draft" : undefined;
  const publishedAt = status === "published" ? new Date().toISOString() : undefined;

  const { error } = await supabase
    .from("articles")
    .update(asInsert({
      title, type, content, excerpt, tags,
      ...(status && { status }),
      ...(publishedAt !== undefined && { published_at: publishedAt }),
    }))
    .eq("id", articleId);

  if (error) return { success: false, error: "Erreur lors de la mise à jour." };

  revalidatePath("/admin/actualites");
  revalidatePath("/actualites");
  return { success: true, message: "Article mis à jour." };
}

// ── PARTENAIRES ──────────────────────────────────────────────

export async function upsertPartner(
  partnerId: string | null,
  _prevState: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const { supabase } = await getAdminUser();

  const name       = (formData.get("name") as string)?.trim();
  const type       = formData.get("type") as string;
  const logoUrl    = (formData.get("logo_url") as string)?.trim() || null;
  const desc       = (formData.get("description") as string)?.trim() || null;
  const websiteUrl = (formData.get("website_url") as string)?.trim() || null;
  const sortOrder  = Number(formData.get("sort_order") ?? 0);
  const isActive   = formData.get("is_active") === "on";

  if (!name || !type) return { success: false, error: "Nom et type sont obligatoires." };

  if (partnerId) {
    const { error } = await supabase
      .from("partners")
      .update(asInsert({ name, type, logo_url: logoUrl, description: desc, website_url: websiteUrl, sort_order: sortOrder, is_active: isActive }))
      .eq("id", partnerId);
    if (error) return { success: false, error: "Erreur lors de la mise à jour." };
  } else {
    const { error } = await supabase
      .from("partners")
      .insert(asInsert({ name, type, logo_url: logoUrl, description: desc, website_url: websiteUrl, sort_order: sortOrder, is_active: isActive }));
    if (error) return { success: false, error: "Erreur lors de la création." };
  }

  revalidatePath("/admin/partenaires");
  revalidatePath("/partenaires");
  return { success: true, message: partnerId ? "Partenaire mis à jour." : "Partenaire créé." };
}
