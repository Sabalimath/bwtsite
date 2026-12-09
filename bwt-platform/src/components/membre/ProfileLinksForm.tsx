"use client";

import { useActionState } from "react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Banner } from "@/components/ui/Banner";
import { updateProfileLinks } from "@/lib/actions/profile";
import type { ActionResult } from "@/lib/actions/auth";
import type { Database } from "@/types/database";

type ProfileRow = Database["public"]["Tables"]["profiles"]["Row"];

const LINKS = [
  { name: "linkedin_url",  label: "LinkedIn",   placeholder: "https://linkedin.com/in/…" },
  { name: "github_url",    label: "GitHub",     placeholder: "https://github.com/…" },
  { name: "portfolio_url", label: "Portfolio",  placeholder: "https://…" },
  { name: "twitter_url",   label: "Twitter / X",placeholder: "https://twitter.com/…" },
];

export function ProfileLinksForm({ profile }: { profile: ProfileRow }) {
  const [state, formAction, isPending] = useActionState<ActionResult | null, FormData>(
    updateProfileLinks,
    null,
  );

  const fieldErrors = state && !state.success ? state.fieldErrors : undefined;

  return (
    <form action={formAction} className="space-y-5 max-w-xl">
      <div>
        <h2 className="font-display text-lg font-bold text-charcoal-900 mb-1">
          Liens professionnels
        </h2>
        <p className="text-sm text-charcoal-400">
          Ces liens apparaissent sur votre profil public (si activé).
        </p>
      </div>

      {state?.success && <Banner variant="success">{state.message}</Banner>}
      {state && !state.success && <Banner variant="error">{state.error}</Banner>}

      {LINKS.map((link) => (
        <Input
          key={link.name}
          label={link.label}
          name={link.name}
          type="url"
          defaultValue={(profile as Record<string, unknown>)[link.name] as string ?? ""}
          placeholder={link.placeholder}
          error={fieldErrors?.[link.name]?.[0]}
        />
      ))}

      {/* Lien personnalisé */}
      <div className="bg-neutral-50 border border-neutral-200 rounded-xl p-5 space-y-4">
        <p className="text-sm font-medium text-charcoal-800">Lien personnalisé</p>
        <Input
          label="URL"
          name="other_url"
          type="url"
          defaultValue={profile.other_url ?? ""}
          placeholder="https://…"
          error={fieldErrors?.["other_url"]?.[0]}
        />
        <Input
          label="Libellé"
          name="other_url_label"
          type="text"
          defaultValue={profile.other_url_label ?? ""}
          placeholder="Mon site, mon blog…"
          hint="Ce libellé s'affiche à la place de l'URL."
          error={fieldErrors?.["other_url_label"]?.[0]}
        />
      </div>

      <Button type="submit" variant="primary" size="md" isLoading={isPending}>
        {isPending ? "Enregistrement…" : "Enregistrer"}
      </Button>
    </form>
  );
}
