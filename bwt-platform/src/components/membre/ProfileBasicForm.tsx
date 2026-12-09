"use client";

import { useActionState } from "react";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { Banner } from "@/components/ui/Banner";
import { updateProfileBasic } from "@/lib/actions/profile";
import type { ActionResult } from "@/lib/actions/auth";
import type { Database } from "@/types/database";

type ProfileRow = Database["public"]["Tables"]["profiles"]["Row"];

export function ProfileBasicForm({ profile }: { profile: ProfileRow }) {
  const [state, formAction, isPending] = useActionState<ActionResult | null, FormData>(
    updateProfileBasic,
    null,
  );

  const fieldErrors = state && !state.success ? state.fieldErrors : undefined;

  return (
    <form action={formAction} className="space-y-5 max-w-xl">
      <div>
        <h2 className="font-display text-lg font-bold text-charcoal-900 mb-1">
          Informations de base
        </h2>
        <p className="text-sm text-charcoal-400">
          Votre identité sur la plateforme BWT.
        </p>
      </div>

      {state?.success && (
        <Banner variant="success">{state.message}</Banner>
      )}
      {state && !state.success && (
        <Banner variant="error">{state.error}</Banner>
      )}

      <div className="grid sm:grid-cols-2 gap-4">
        <Input
          label="Prénom"
          name="first_name"
          type="text"
          required
          defaultValue={profile.first_name}
          error={fieldErrors?.["first_name"]?.[0]}
        />
        <Input
          label="Nom"
          name="last_name"
          type="text"
          required
          defaultValue={profile.last_name}
          error={fieldErrors?.["last_name"]?.[0]}
        />
      </div>

      <Input
        label="Titre professionnel"
        name="title"
        type="text"
        defaultValue={profile.title ?? ""}
        placeholder="Ex. Développeuse Full Stack, Étudiante en IA…"
        hint="Ce titre apparaît sous votre nom sur votre profil."
        error={fieldErrors?.["title"]?.[0]}
      />

      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label htmlFor="bio" className="text-sm font-medium text-charcoal-800">
            Biographie courte
          </label>
          <span className="text-xs text-charcoal-400" id="bio-counter">
            {/* Compteur affiché dynamiquement via defaultValue */}
          </span>
        </div>
        <textarea
          id="bio"
          name="bio"
          rows={4}
          maxLength={500}
          defaultValue={profile.bio ?? ""}
          placeholder="Quelques mots sur votre parcours, vos passions, ce qui vous anime dans la tech…"
          className="w-full px-3.5 py-3 rounded-md border border-neutral-300 bg-white text-sm text-charcoal-800 placeholder:text-charcoal-200 focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500 resize-none transition-colors"
        />
        <p className="text-xs text-charcoal-400 mt-1">Maximum 500 caractères.</p>
        {fieldErrors?.["bio"]?.[0] && (
          <p className="text-xs text-error-700 mt-1" role="alert">{fieldErrors["bio"][0]}</p>
        )}
      </div>

      <Input
        label="URL de la photo de profil"
        name="avatar_url"
        type="url"
        defaultValue={profile.avatar_url ?? ""}
        placeholder="https://…"
        hint="Lien vers votre photo (depuis Supabase Storage ou externe). La gestion d'upload sera disponible prochainement."
        error={fieldErrors?.["avatar_url"]?.[0]}
      />

      <Button
        type="submit"
        variant="primary"
        size="md"
        isLoading={isPending}
      >
        {isPending ? "Enregistrement…" : "Enregistrer"}
      </Button>
    </form>
  );
}
