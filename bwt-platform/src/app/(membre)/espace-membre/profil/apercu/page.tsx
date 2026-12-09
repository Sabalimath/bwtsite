import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";

import { createClient } from "@/lib/supabase/server";
import { Avatar } from "@/components/ui/Avatar";
import { AvailabilityBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Banner } from "@/components/ui/Banner";
import type { Database } from "@/types/database";

export const metadata: Metadata = {
  title: "Aperçu du profil",
  robots: { index: false },
};

type ProfileRow = Database["public"]["Tables"]["profiles"]["Row"];
type ProjectRow = Database["public"]["Tables"]["projects"]["Row"];

const EXPERIENCE_LABELS: Record<string, string> = {
  etudiante:    "Étudiante",
  debutante:    "Débutante",
  intermediaire: "Intermédiaire",
  experte:      "Experte",
};

export default async function ProfilApercuPage() {
  const supabase = await createClient();
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) redirect("/connexion");

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", session.user.id)
    .single() as { data: ProfileRow | null; error: unknown };

  if (!profile) redirect("/connexion");

  const { data: projects } = await supabase
    .from("projects")
    .select("*")
    .eq("profile_id", session.user.id)
    .order("sort_order") as { data: ProjectRow[] | null; error: unknown };

  const displayName = profile.show_full_name
    ? `${profile.first_name} ${profile.last_name}`
    : profile.first_name;

  const location = [
    profile.show_city && profile.city,
    profile.show_city && profile.country,
  ].filter(Boolean).join(", ");

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-charcoal-900">
            Aperçu de votre profil
          </h1>
          <p className="text-sm text-charcoal-400 mt-1">
            Voici comment votre profil apparaît publiquement.
          </p>
        </div>
        <Link href="/espace-membre/profil" className="text-sm font-medium text-rose-600 hover:text-rose-700 transition-colors">
          ← Modifier mon profil
        </Link>
      </div>

      {/* Bannière visibilité */}
      {!profile.is_public_profile && (
        <Banner
          variant="info"
          title="Profil non public"
          action={{ label: "Activer la visibilité publique", href: "/espace-membre/profil/confidentialite" }}
        >
          Votre profil n'est pas visible publiquement. Seules les membres connectées peuvent le consulter.
        </Banner>
      )}

      {/* Aperçu */}
      <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden">
        {/* En-tête profil */}
        <div className="bg-charcoal-900 relative overflow-hidden px-8 pb-0 pt-8">
          <div className="absolute inset-0 bg-gradient-to-br from-charcoal-800 to-charcoal-900" aria-hidden="true" />
          <div className="relative flex flex-col sm:flex-row items-start gap-5 pb-6">
            <Avatar
              src={profile.avatar_url}
              firstName={profile.first_name}
              lastName={profile.last_name}
              size="2xl"
            />
            <div className="flex-1">
              <h2 className="font-display text-2xl font-extrabold text-white mb-1">
                {displayName}
              </h2>
              {profile.title && (
                <p className="text-white/60 mb-2">{profile.title}</p>
              )}
              <div className="flex flex-wrap items-center gap-3 text-sm text-white/50">
                {location && (
                  <span>📍 {location}</span>
                )}
                {profile.experience_level && (
                  <span>⭐ {EXPERIENCE_LABELS[profile.experience_level]}</span>
                )}
                {profile.show_availability && profile.is_available && (
                  <AvailabilityBadge />
                )}
              </div>
              {profile.domains.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {profile.domains.map((d) => (
                    <span key={d} className="bg-rose-500/20 text-rose-200 rounded-full px-3 py-0.5 text-xs font-medium">
                      {d}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Corps */}
        <div className="p-8 space-y-8">
          {profile.bio && (
            <section>
              <h3 className="font-display text-sm font-bold text-charcoal-900 mb-3 uppercase tracking-wider">
                À propos
              </h3>
              <p className="text-charcoal-600 text-sm leading-relaxed whitespace-pre-wrap">
                {profile.bio}
              </p>
            </section>
          )}

          {profile.skills.length > 0 && (
            <section>
              <h3 className="font-display text-sm font-bold text-charcoal-900 mb-3 uppercase tracking-wider">
                Compétences
              </h3>
              <div className="flex flex-wrap gap-2">
                {profile.skills.map((skill) => (
                  <span key={skill} className="bg-neutral-100 text-charcoal-700 rounded-full px-3 py-1 text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          )}

          {projects && projects.length > 0 && (
            <section>
              <h3 className="font-display text-sm font-bold text-charcoal-900 mb-3 uppercase tracking-wider">
                Projets
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {projects.map((project) => (
                  <div key={project.id} className="border border-neutral-200 rounded-xl p-4">
                    <p className="font-display text-sm font-bold text-charcoal-900 mb-1">{project.title}</p>
                    {project.description && (
                      <p className="text-xs text-charcoal-400 mb-2 line-clamp-2">{project.description}</p>
                    )}
                    {project.url && (
                      <a href={project.url} target="_blank" rel="noopener noreferrer" className="text-xs text-rose-600">
                        Voir →
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <Button as="a" href="/espace-membre/profil" variant="primary" size="md">
          Modifier mon profil
        </Button>
        <Button as="a" href="/espace-membre/profil/confidentialite" variant="secondary" size="md">
          Paramètres de confidentialité
        </Button>
        {profile.is_public_profile && (
          <Button as="a" href={`/membres/${profile.slug}`} variant="ghost" size="md">
            Voir ma page publique →
          </Button>
        )}
      </div>
    </div>
  );
}
