"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Banner } from "@/components/ui/Banner";
import type { ActionResult } from "@/lib/actions/auth";
import type { Event } from "@/types/models";

const EVENT_TYPES = [
  { value: "en_ligne",   label: "En ligne" },
  { value: "presentiel", label: "Présentiel" },
  { value: "hybride",    label: "Hybride" },
];

const EVENT_STATUSES = [
  { value: "upcoming",  label: "À venir" },
  { value: "ongoing",   label: "En cours" },
  { value: "past",      label: "Passé" },
  { value: "cancelled", label: "Annulé" },
];

type EventFormProps = {
  event?: Event;
  action: (prev: ActionResult | null, formData: FormData) => Promise<ActionResult>;
};

export function EventForm({ event, action }: EventFormProps) {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState<ActionResult | null, FormData>(action, null);

  useEffect(() => {
    if (state?.success) setTimeout(() => router.push("/admin/evenements"), 1000);
  }, [state, router]);

  // Formatter la date pour l'input datetime-local
  const toDatetimeLocal = (iso?: string) => iso ? iso.slice(0, 16) : "";

  return (
    <form action={formAction} className="space-y-6">
      {state?.success && <Banner variant="success">{state.message} Redirection…</Banner>}
      {state && !state.success && <Banner variant="error">{state.error}</Banner>}

      <div className="grid sm:grid-cols-2 gap-5">
        <div className="sm:col-span-2">
          <Input label="Titre" name="title" type="text" required defaultValue={event?.title ?? ""} placeholder="Nom de l'événement" />
        </div>

        <div>
          <label htmlFor="ev-type" className="block text-sm font-medium text-charcoal-800 mb-1.5">
            Format <span className="text-rose-500" aria-hidden="true">*</span>
          </label>
          <select id="ev-type" name="type" required defaultValue={event?.type ?? ""}
            className="h-11 w-full px-3.5 rounded-md border border-neutral-300 bg-white text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500 transition-colors">
            <option value="">Sélectionner</option>
            {EVENT_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
          </select>
        </div>

        {event && (
          <div>
            <label htmlFor="ev-status" className="block text-sm font-medium text-charcoal-800 mb-1.5">Statut</label>
            <select id="ev-status" name="status" defaultValue={event.status}
              className="h-11 w-full px-3.5 rounded-md border border-neutral-300 bg-white text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500 transition-colors">
              {EVENT_STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
            </select>
          </div>
        )}

        <div>
          <label htmlFor="ev-start" className="block text-sm font-medium text-charcoal-800 mb-1.5">
            Date de début <span className="text-rose-500" aria-hidden="true">*</span>
          </label>
          <input id="ev-start" name="starts_at" type="datetime-local" required defaultValue={toDatetimeLocal(event?.starts_at)}
            className="h-11 w-full px-3.5 rounded-md border border-neutral-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500 transition-colors" />
        </div>

        <div>
          <label htmlFor="ev-end" className="block text-sm font-medium text-charcoal-800 mb-1.5">Date de fin</label>
          <input id="ev-end" name="ends_at" type="datetime-local" defaultValue={toDatetimeLocal(event?.ends_at ?? "")}
            className="h-11 w-full px-3.5 rounded-md border border-neutral-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500 transition-colors" />
        </div>

        <Input label="Lieu (ou lien de connexion)" name="location" type="text" defaultValue={event?.location ?? ""} placeholder="Adresse ou URL…" />
        <Input label="Lien d'inscription" name="registration_url" type="url" defaultValue={event?.registration_url ?? ""} placeholder="https://…" />
        <Input label="Organisateur" name="organizer" type="text" defaultValue={event?.organizer ?? ""} placeholder="BWT ou organisation partenaire" />

        <div className="sm:col-span-2">
          <label htmlFor="ev-desc" className="block text-sm font-medium text-charcoal-800 mb-1.5">
            Description <span className="text-rose-500" aria-hidden="true">*</span>
          </label>
          <textarea id="ev-desc" name="description" required rows={6} defaultValue={event?.description ?? ""}
            placeholder="Programme, intervenantes, informations pratiques…"
            className="w-full px-3.5 py-3 rounded-md border border-neutral-300 bg-white text-sm placeholder:text-charcoal-200 focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500 resize-y transition-colors" />
        </div>

        <div className="sm:col-span-2">
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" name="is_members_only" defaultChecked={event?.is_members_only ?? false} className="w-4 h-4 rounded accent-rose-500" />
            <span className="text-sm text-charcoal-700">Réservé aux membres</span>
          </label>
        </div>
      </div>

      <div className="flex gap-3">
        <Button type="submit" variant="primary" size="md" isLoading={isPending}>
          {isPending ? "Enregistrement…" : (event ? "Mettre à jour" : "Créer l'événement")}
        </Button>
        <Button as="a" href="/admin/evenements" variant="ghost" size="md">Annuler</Button>
      </div>
    </form>
  );
}
