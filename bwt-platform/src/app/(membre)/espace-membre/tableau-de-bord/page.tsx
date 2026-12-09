import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";
import { getRecentOpportunities } from "@/lib/queries/opportunities";
import { getEvents } from "@/lib/queries/events";
import { getFeaturedMembers } from "@/lib/queries/members";
import { OpportunityCard } from "@/components/public/OpportunityCard";
import { EventCard } from "@/components/public/EventCard";
import { MemberCard } from "@/components/public/MemberCard";
import { Button } from "@/components/ui/Button";
import { Avatar } from "@/components/ui/Avatar";
import type { Database } from "@/types/database";

export const metadata: Metadata = {
  title: "Tableau de bord",
  robots: { index: false },
};

type ProfileRow = Database["public"]["Tables"]["profiles"]["Row"];

function computeProfileCompletion(profile: ProfileRow): number {
  const fields: (keyof ProfileRow)[] = [
    "first_name", "last_name", "title", "bio",
    "country", "experience_level", "linkedin_url",
  ];
  let filled = 0;
  for (const f of fields) { if (profile[f]) filled++; }
  if (profile.domains.length > 0) filled++;
  if (profile.skills.length > 0)  filled++;
  return Math.round((filled / (fields.length + 2)) * 100);
}

export default async function TableauDeBordPage() {
  const supabase = await createClient();
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) redirect("/connexion");

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", session.user.id)
    .single() as { data: ProfileRow | null; error: unknown };

  if (!profile) redirect("/connexion");

  const completion = computeProfileCompletion(profile);
  const isFirstLogin = !profile.last_seen_at;

  // Données parallèles
  const [opportunities, { events }, newMembers] = await Promise.all([
    getRecentOpportunities(3),
    getEvents({ status: "upcoming", isAuthenticated: true, limit: 3 }),
    getFeaturedMembers(3),
  ]);

  return (
    <div className="space-y-8">
      {/* Message de bienvenue */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <Avatar
            src={profile.avatar_url}
            firstName={profile.first_name}
            lastName={profile.last_name}
            size="lg"
          />
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-charcoal-900">
              {isFirstLogin ? "Bienvenue," : "Bonjour,"}{" "}
              {profile.first_name} !
            </h1>
            <p className="text-sm text-charcoal-400 mt-0.5">
              {isFirstLogin
                ? "Votre compte BWT est actif. Commencez par compléter votre profil."
                : "Votre espace BWT"}
            </p>
          </div>
        </div>

        <div className="flex gap-3 flex-shrink-0">
          <Button as="a" href="/espace-membre/profil" variant="secondary" size="sm">
            Mon profil
          </Button>
          <Button as="a" href="/espace-membre/membres" variant="ghost" size="sm">
            Annuaire
          </Button>
        </div>
      </div>

      {/* Alerte profil incomplet */}
      {completion < 60 && (
        <div className="bg-warning-50 border border-warning-500/30 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-warning-700 mb-1">
              Votre profil est incomplet ({completion}%)
            </p>
            <p className="text-xs text-warning-700/80 leading-relaxed">
              Complétez votre profil pour apparaître dans l'annuaire et être visible des recruteurs et partenaires.
            </p>
            {/* Barre de progression */}
            <div className="mt-3 w-full max-w-xs h-1.5 bg-warning-500/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-warning-500 rounded-full transition-all duration-500"
                style={{ width: `${completion}%` }}
              />
            </div>
          </div>
          <Button as="a" href="/espace-membre/profil" variant="primary" size="sm" className="flex-shrink-0">
            Compléter mon profil
          </Button>
        </div>
      )}

      {/* Grille principale */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Stat : statut du profil */}
        <div className="bg-white border border-neutral-200 rounded-xl p-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-charcoal-400 mb-3">
            Mon profil
          </p>
          <p className="font-display text-3xl font-extrabold text-charcoal-900 mb-1">
            {completion}%
          </p>
          <p className="text-xs text-charcoal-400 mb-3">
            {completion >= 60 ? "Profil complet" : "À compléter"}
          </p>
          <div className="h-1.5 bg-neutral-100 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${completion >= 60 ? "bg-success-500" : "bg-warning-500"}`}
              style={{ width: `${completion}%` }}
            />
          </div>
        </div>

        {/* Stat : visibilité */}
        <div className="bg-white border border-neutral-200 rounded-xl p-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-charcoal-400 mb-3">
            Visibilité
          </p>
          <p className="font-display text-lg font-bold text-charcoal-900 mb-1">
            {profile.is_public_profile ? "Profil public" : "Profil privé"}
          </p>
          <p className="text-xs text-charcoal-400 mb-3">
            {profile.is_public_profile
              ? "Votre profil est visible publiquement."
              : "Visible aux membres uniquement."}
          </p>
          <Link
            href="/espace-membre/profil/confidentialite"
            className="text-xs font-medium text-rose-600 hover:text-rose-700 transition-colors"
          >
            Modifier →
          </Link>
        </div>

        {/* Stat : opportunités sauvegardées */}
        <div className="bg-white border border-neutral-200 rounded-xl p-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-charcoal-400 mb-3">
            Mes opportunités
          </p>
          <p className="font-display text-lg font-bold text-charcoal-900 mb-1">
            Sauvegardées
          </p>
          <p className="text-xs text-charcoal-400 mb-3">
            Retrouvez les opportunités mises de côté.
          </p>
          <Link
            href="/espace-membre/opportunites/sauvegardees"
            className="text-xs font-medium text-rose-600 hover:text-rose-700 transition-colors"
          >
            Voir les sauvegardées →
          </Link>
        </div>
      </div>

      {/* Dernières opportunités */}
      <section aria-labelledby="dash-opportunites-title">
        <div className="flex items-center justify-between mb-5">
          <h2
            id="dash-opportunites-title"
            className="font-display text-lg font-bold text-charcoal-900"
          >
            Dernières opportunités
          </h2>
          <Link
            href="/espace-membre/opportunites"
            className="text-sm font-medium text-rose-600 hover:text-rose-700 transition-colors"
          >
            Voir tout →
          </Link>
        </div>

        {opportunities.length === 0 ? (
          <p className="text-sm text-charcoal-400">Aucune opportunité pour le moment.</p>
        ) : (
          <div className="flex flex-col gap-3">
            {opportunities.map((opp) => (
              <OpportunityCard key={opp.id} opportunity={opp} variant="compact" />
            ))}
          </div>
        )}
      </section>

      {/* Prochains événements */}
      {events.length > 0 && (
        <section aria-labelledby="dash-evenements-title">
          <div className="flex items-center justify-between mb-5">
            <h2
              id="dash-evenements-title"
              className="font-display text-lg font-bold text-charcoal-900"
            >
              Prochains événements
            </h2>
            <Link
              href="/espace-membre/evenements"
              className="text-sm font-medium text-rose-600 hover:text-rose-700 transition-colors"
            >
              Voir tout →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </section>
      )}

      {/* Nouvelles membres */}
      {newMembers.length > 0 && (
        <section aria-labelledby="dash-membres-title">
          <div className="flex items-center justify-between mb-5">
            <h2
              id="dash-membres-title"
              className="font-display text-lg font-bold text-charcoal-900"
            >
              Dans la communauté
            </h2>
            <Link
              href="/espace-membre/membres"
              className="text-sm font-medium text-rose-600 hover:text-rose-700 transition-colors"
            >
              Voir toutes →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {newMembers.map((member) => (
              <MemberCard key={member.id} member={member} />
            ))}
          </div>
        </section>
      )}

      {/* Raccourcis rapides */}
      <section aria-labelledby="dash-raccourcis-title">
        <h2
          id="dash-raccourcis-title"
          className="font-display text-lg font-bold text-charcoal-900 mb-5"
        >
          Raccourcis
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: "Modifier mon profil",   href: "/espace-membre/profil",           icon: "✏" },
            { label: "Voir l'annuaire",        href: "/espace-membre/membres",          icon: "⟡" },
            { label: "Toutes les opportunités",href: "/espace-membre/opportunites",     icon: "◈" },
            { label: "Mes paramètres",         href: "/espace-membre/parametres",       icon: "⚙" },
          ].map((shortcut) => (
            <Link
              key={shortcut.href}
              href={shortcut.href}
              className="bg-white border border-neutral-200 rounded-xl p-4 text-center hover:border-rose-200 hover:bg-rose-50/30 transition-all group"
            >
              <span className="text-2xl block mb-2 group-hover:scale-110 transition-transform" aria-hidden="true">
                {shortcut.icon}
              </span>
              <span className="text-xs font-medium text-charcoal-700 group-hover:text-rose-700 transition-colors">
                {shortcut.label}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
