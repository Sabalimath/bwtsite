"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/Button";
import { Banner } from "@/components/ui/Banner";
import { updateNotificationPrefs } from "@/lib/actions/settings";
import type { ActionResult } from "@/lib/actions/auth";
import type { Database } from "@/types/database";

type NotifPrefs = Database["public"]["Tables"]["notification_preferences"]["Row"];

const NOTIF_OPTIONS = [
  {
    name: "notify_new_opportunities" as const,
    label: "Nouvelles opportunités",
    description: "Recevez un email lorsque de nouvelles opportunités (emplois, stages, formations…) sont publiées.",
  },
  {
    name: "notify_new_events" as const,
    label: "Nouveaux événements",
    description: "Recevez un email lors de l'annonce d'un nouveau événement BWT.",
  },
  {
    name: "notify_bwt_news" as const,
    label: "Actualités BWT",
    description: "Restez informée des nouvelles de la communauté, portraits de membres et ressources.",
  },
  {
    name: "notify_saved_deadlines" as const,
    label: "Rappels d'échéances",
    description: "Recevez un rappel avant la date limite d'une opportunité que vous avez sauvegardée.",
  },
];

export function NotificationsForm({ prefs }: { prefs: NotifPrefs }) {
  const [state, formAction, isPending] = useActionState<ActionResult | null, FormData>(
    updateNotificationPrefs, null,
  );

  return (
    <form action={formAction} className="space-y-6 max-w-xl">
      {state?.success && <Banner variant="success">{state.message}</Banner>}
      {state && !state.success && <Banner variant="error">{state.error}</Banner>}

      <div className="divide-y divide-neutral-100">
        {NOTIF_OPTIONS.map((option) => (
          <label key={option.name} className="flex items-start justify-between gap-4 py-5 first:pt-0 last:pb-0 cursor-pointer group">
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-charcoal-900 group-hover:text-rose-700 transition-colors">
                {option.label}
              </p>
              <p className="text-xs text-charcoal-400 mt-0.5 leading-relaxed">
                {option.description}
              </p>
            </div>
            <div className="flex-shrink-0 relative">
              <input
                type="checkbox"
                name={option.name}
                defaultChecked={prefs[option.name]}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-neutral-200 rounded-full peer peer-checked:bg-rose-500 transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-5" />
            </div>
          </label>
        ))}
      </div>

      <Button type="submit" variant="primary" size="md" isLoading={isPending}>
        {isPending ? "Enregistrement…" : "Enregistrer les préférences"}
      </Button>
    </form>
  );
}
