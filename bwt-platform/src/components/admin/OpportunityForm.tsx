"use client";

import { useActionState } from "react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Banner } from "@/components/ui/Banner";
import type { ActionResult } from "@/lib/actions/auth";
import type { Opportunity } from "@/types/models";

const OPPORTUNITY_TYPES = [
  { value: "emploi",             label: "Emploi" },
  { value: "stage",              label: "Stage" },
  { value: "formation",          label: "Formation" },
  { value: "bourse",             label: "Bourse / Programme" },
  { value: "concours",           label: "Concours / Hackathon" },
  { value: "appel_candidatures", label: "Appel à candidatures" },
  { value: "autre",              label: "Autre" },
];

type OpportunityFormProps = {
  opportunity?: Opportunity;
  action: (prev: ActionResult | null, formData: FormData) => Promise<ActionResult>;
};

export function OpportunityForm({ opportunity, action }: OpportunityFormProps) {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState<ActionResult | null, FormData>(action, null);

  useEffect(() => {
    if (state?.success) {
      setTimeout(() => router.push("/admin/opportunites"), 1000);
    }
  }, [state, router]);

  return (
    <form action={formAction} className="space-y-6">
      {state?.success && <Banner variant="success">{state.message} Redirection…</Banner>}
      {state && !state.success && <Banner variant="error">{state.error}</Banner>}

      <div className="grid sm:grid-cols-2 gap-5">
        <div className="sm:col-span-2">
          <Input label="Titre" name="title" type="text" required defaultValue={opportunity?.title ?? ""} placeholder="Intitulé de l'opportunité" />
        </div>

        <div>
          <label htmlFor="opp-type" className="block text-sm font-medium text-charcoal-800 mb-1.5">
            Type <span className="text-rose-500" aria-hidden="true">*</span>
          </label>
          <select
            id="opp-type"
            name="type"
            required
            defaultValue={opportunity?.type ?? ""}
            className="h-11 w-full px-3.5 rounded-md border border-neutral-300 bg-white text-sm text-charcoal-800 appearance-none focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500 transition-colors"
          >
            <option value="">Sélectionner un type</option>
            {OPPORTUNITY_TYPES.map((t) => (
              <option key={t.value} value={t.value}>{t.label}</option>
            ))}
          </select>
        </div>

        <Input label="Organisation" name="organization" type="text" required defaultValue={opportunity?.organization ?? ""} placeholder="Nom de l'organisation" />

        <Input label="Pays / Région" name="location" type="text" defaultValue={opportunity?.location ?? ""} placeholder="Bénin, Africa, Remote…" />

        <Input label="Date limite" name="deadline" type="date" required defaultValue={opportunity?.deadline ?? ""} />

        <div className="sm:col-span-2">
          <Input label="Lien externe" name="external_url" type="url" required defaultValue={opportunity?.external_url ?? ""} placeholder="https://…" />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="opp-desc" className="block text-sm font-medium text-charcoal-800 mb-1.5">
            Description <span className="text-rose-500" aria-hidden="true">*</span>
          </label>
          <textarea
            id="opp-desc"
            name="description"
            required
            rows={8}
            defaultValue={opportunity?.description ?? ""}
            placeholder="Description complète de l'opportunité…"
            className="w-full px-3.5 py-3 rounded-md border border-neutral-300 bg-white text-sm text-charcoal-800 placeholder:text-charcoal-200 focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500 resize-y transition-colors"
          />
        </div>

        <div className="sm:col-span-2">
          <Input
            label="Tags (séparés par des virgules)"
            name="tags"
            type="text"
            defaultValue={opportunity?.tags.join(", ") ?? ""}
            placeholder="Data, No-code, Francophone…"
            hint="Ces tags aident au filtrage et à la recherche."
          />
        </div>

        {/* Toggles */}
        <div className="sm:col-span-2 flex flex-wrap gap-6">
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" name="is_remote" defaultChecked={opportunity?.is_remote ?? false} className="w-4 h-4 rounded accent-rose-500" />
            <span className="text-sm text-charcoal-700">Remote / International</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" name="is_featured" defaultChecked={opportunity?.is_featured ?? false} className="w-4 h-4 rounded accent-rose-500" />
            <span className="text-sm text-charcoal-700">Mettre en avant</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" name="is_members_only" defaultChecked={opportunity?.is_members_only ?? false} className="w-4 h-4 rounded accent-rose-500" />
            <span className="text-sm text-charcoal-700">Membres uniquement</span>
          </label>
        </div>
      </div>

      <div className="flex gap-3">
        <Button type="submit" variant="primary" size="md" isLoading={isPending}>
          {isPending ? "Enregistrement…" : (opportunity ? "Mettre à jour" : "Publier l'opportunité")}
        </Button>
        <Button as="a" href="/admin/opportunites" variant="ghost" size="md">
          Annuler
        </Button>
      </div>
    </form>
  );
}
