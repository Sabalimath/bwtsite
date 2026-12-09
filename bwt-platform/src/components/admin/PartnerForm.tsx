"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Banner } from "@/components/ui/Banner";
import type { ActionResult } from "@/lib/actions/auth";
import type { Database } from "@/types/database";

type PartnerRow = Database["public"]["Tables"]["partners"]["Row"];

const PARTNER_TYPES = [
  { value: "institutionnel", label: "Institutionnel" },
  { value: "sponsor",        label: "Sponsor" },
  { value: "technique",      label: "Technique" },
  { value: "media",          label: "Média" },
];

type PartnerFormProps = {
  partner?: PartnerRow;
  action: (prev: ActionResult | null, formData: FormData) => Promise<ActionResult>;
};

export function PartnerForm({ partner, action }: PartnerFormProps) {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState<ActionResult | null, FormData>(action, null);

  useEffect(() => {
    if (state?.success) setTimeout(() => router.push("/admin/partenaires"), 1000);
  }, [state, router]);

  return (
    <form action={formAction} className="space-y-5 max-w-xl">
      {state?.success && <Banner variant="success">{state.message} Redirection…</Banner>}
      {state && !state.success && <Banner variant="error">{state.error}</Banner>}

      <Input label="Nom" name="name" type="text" required defaultValue={partner?.name ?? ""} placeholder="Nom du partenaire" />

      <div>
        <label htmlFor="p-type" className="block text-sm font-medium text-charcoal-800 mb-1.5">
          Type <span className="text-rose-500" aria-hidden="true">*</span>
        </label>
        <select id="p-type" name="type" required defaultValue={partner?.type ?? ""}
          className="h-11 w-full px-3.5 rounded-md border border-neutral-300 bg-white text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500 transition-colors">
          <option value="">Sélectionner</option>
          {PARTNER_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
        </select>
      </div>

      <Input label="URL du logo" name="logo_url" type="url" defaultValue={partner?.logo_url ?? ""} placeholder="https://…" />
      <Input label="Site web" name="website_url" type="url" defaultValue={partner?.website_url ?? ""} placeholder="https://…" />

      <div>
        <label htmlFor="p-desc" className="block text-sm font-medium text-charcoal-800 mb-1.5">Description courte</label>
        <textarea id="p-desc" name="description" rows={3} defaultValue={partner?.description ?? ""}
          placeholder="En quoi consiste le partenariat…"
          className="w-full px-3.5 py-3 rounded-md border border-neutral-300 bg-white text-sm placeholder:text-charcoal-200 focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500 resize-none transition-colors" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Input label="Ordre d'affichage" name="sort_order" type="number" min="0" defaultValue={String(partner?.sort_order ?? 0)} hint="Les plus petits chiffres s'affichent en premier." />
        <div className="flex flex-col gap-1.5 justify-end pb-0.5">
          <label className="flex items-center gap-3 cursor-pointer h-11">
            <input type="checkbox" name="is_active" defaultChecked={partner?.is_active ?? true} className="w-4 h-4 rounded accent-rose-500" />
            <span className="text-sm text-charcoal-700">Partenaire actif</span>
          </label>
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <Button type="submit" variant="primary" size="md" isLoading={isPending}>
          {isPending ? "Enregistrement…" : (partner ? "Mettre à jour" : "Créer le partenaire")}
        </Button>
        <Button as="a" href="/admin/partenaires" variant="ghost" size="md">Annuler</Button>
      </div>
    </form>
  );
}
