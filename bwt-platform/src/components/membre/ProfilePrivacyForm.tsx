"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/Button";
import { Banner } from "@/components/ui/Banner";
import { updateProfilePrivacy } from "@/lib/actions/profile";
import type { ActionResult } from "@/lib/actions/auth";
import type { Database } from "@/types/database";

type ProfileRow = Database["public"]["Tables"]["profiles"]["Row"];

type ToggleRowProps = {
  name: string;
  label: string;
  description: string;
  defaultChecked: boolean;
  warning?: string;
};

function ToggleRow({ name, label, description, defaultChecked, warning }: ToggleRowProps) {
  return (
    <label className="flex items-start justify-between gap-4 cursor-pointer group">
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-charcoal-900 group-hover:text-rose-700 transition-colors">
          {label}
        </p>
        <p className="text-xs text-charcoal-400 mt-0.5 leading-relaxed">{description}</p>
        {warning && (
          <p className="text-xs text-warning-700 font-medium mt-1">{warning}</p>
        )}
      </div>
      <div className="flex-shrink-0 relative">
        <input
          type="checkbox"
          name={name}
          defaultChecked={defaultChecked}
          className="sr-only peer"
        />
        <div className="w-11 h-6 bg-neutral-200 rounded-full peer peer-checked:bg-rose-500 transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-5" />
      </div>
    </label>
  );
}

export function ProfilePrivacyForm({ profile }: { profile: ProfileRow }) {
  const [state, formAction, isPending] = useActionState<ActionResult | null, FormData>(
    updateProfilePrivacy,
    null,
  );

  const SECTIONS = [
    {
      title: "Visibilité générale",
      rows: [
        {
          name: "is_public_profile",
          label: "Profil visible publiquement",
          description: "Votre profil est accessible à toutes sans connexion et apparaît dans l'annuaire public.",
          defaultChecked: profile.is_public_profile,
        },
      ],
    },
    {
      title: "Champs visibles publiquement",
      rows: [
        {
          name: "show_full_name",
          label: "Afficher mon nom complet",
          description: "Si désactivé, seul votre prénom est affiché.",
          defaultChecked: profile.show_full_name,
        },
        {
          name: "show_city",
          label: "Afficher ma ville et mon pays",
          description: "Votre localisation est affichée sur votre profil et dans l'annuaire.",
          defaultChecked: profile.show_city,
        },
        {
          name: "show_email",
          label: "Afficher mon adresse email",
          description: "Votre email sera visible directement sur votre profil public.",
          defaultChecked: profile.show_email,
          warning: profile.show_email ? "⚠ Votre email est actuellement visible publiquement." : undefined,
        },
        {
          name: "show_availability",
          label: "Afficher ma disponibilité",
          description: "Le badge \"Disponible pour des opportunités\" apparaît sur votre profil.",
          defaultChecked: profile.show_availability,
        },
      ],
    },
    {
      title: "Interactions",
      rows: [
        {
          name: "allow_contact_form",
          label: "Autoriser le formulaire de contact",
          description: "Les visiteuses peuvent vous envoyer un message via un formulaire anonymisé (votre email n'est jamais révélé).",
          defaultChecked: profile.allow_contact_form,
        },
        {
          name: "allow_featured",
          label: "Autoriser la mise en avant sur la page d'accueil",
          description: "BWT peut afficher votre profil dans la section \"Membres en vedette\" de la page d'accueil.",
          defaultChecked: profile.allow_featured,
        },
      ],
    },
  ];

  return (
    <form action={formAction} className="space-y-8 max-w-2xl">
      {state?.success && <Banner variant="success">{state.message}</Banner>}
      {state && !state.success && <Banner variant="error">{state.error}</Banner>}

      {SECTIONS.map((section) => (
        <section key={section.title}>
          <h2 className="font-display text-sm font-bold text-charcoal-900 uppercase tracking-wider mb-4">
            {section.title}
          </h2>
          <div className="divide-y divide-neutral-100 space-y-4">
            {section.rows.map((row) => (
              <div key={row.name} className="pt-4 first:pt-0">
                <ToggleRow {...row} />
              </div>
            ))}
          </div>
        </section>
      ))}

      <Button type="submit" variant="primary" size="md" isLoading={isPending}>
        {isPending ? "Enregistrement…" : "Enregistrer les paramètres"}
      </Button>
    </form>
  );
}
