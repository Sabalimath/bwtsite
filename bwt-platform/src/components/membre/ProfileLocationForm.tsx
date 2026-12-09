"use client";

import { useActionState } from "react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Banner } from "@/components/ui/Banner";
import { updateProfileLocation } from "@/lib/actions/profile";
import type { ActionResult } from "@/lib/actions/auth";
import type { Database } from "@/types/database";

type ProfileRow = Database["public"]["Tables"]["profiles"]["Row"];

export function ProfileLocationForm({ profile }: { profile: ProfileRow }) {
  const [state, formAction, isPending] = useActionState<ActionResult | null, FormData>(
    updateProfileLocation,
    null,
  );

  return (
    <form action={formAction} className="space-y-5 max-w-xl">
      <div>
        <h2 className="font-display text-lg font-bold text-charcoal-900 mb-1">
          Localisation
        </h2>
        <p className="text-sm text-charcoal-400">
          Votre pays et ville — contrôlables depuis vos paramètres de confidentialité.
        </p>
      </div>

      {state?.success && <Banner variant="success">{state.message}</Banner>}
      {state && !state.success && <Banner variant="error">{state.error}</Banner>}

      <Input
        label="Pays de résidence"
        name="country"
        type="text"
        defaultValue={profile.country ?? ""}
        placeholder="Ex. Bénin, France, Côte d'Ivoire…"
      />

      <Input
        label="Ville"
        name="city"
        type="text"
        defaultValue={profile.city ?? ""}
        placeholder="Ex. Cotonou, Paris…"
        hint="Optionnel. Visible selon vos paramètres de confidentialité."
      />

      <Button type="submit" variant="primary" size="md" isLoading={isPending}>
        {isPending ? "Enregistrement…" : "Enregistrer"}
      </Button>
    </form>
  );
}
