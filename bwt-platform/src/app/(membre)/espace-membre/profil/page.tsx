import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";

import { createClient } from "@/lib/supabase/server";
import { ProfileBasicForm } from "@/components/membre/ProfileBasicForm";
import { ProfileLocationForm } from "@/components/membre/ProfileLocationForm";
import { ProfileProfessionalForm } from "@/components/membre/ProfileProfessionalForm";
import { ProfileLinksForm } from "@/components/membre/ProfileLinksForm";
import { ProfileProjectsSection } from "@/components/membre/ProfileProjectsSection";
import type { Database } from "@/types/database";

export const metadata: Metadata = {
  title: "Mon profil",
  robots: { index: false },
};

type ProfileRow = Database["public"]["Tables"]["profiles"]["Row"];
type ProjectRow = Database["public"]["Tables"]["projects"]["Row"];

type SearchParams = Promise<{ tab?: string }>;

const TABS = [
  { id: "base",          label: "Informations" },
  { id: "localisation",  label: "Localisation" },
  { id: "professionnel", label: "Profil pro" },
  { id: "projets",       label: "Projets" },
  { id: "liens",         label: "Liens" },
];

export default async function ProfilPage({ searchParams }: { searchParams: SearchParams }) {
  const supabase = await createClient();
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) redirect("/connexion");

  const params = await searchParams;
  const activeTab = TABS.find((t) => t.id === params.tab)?.id ?? "base";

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

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-charcoal-900">
            Mon profil
          </h1>
          <p className="text-sm text-charcoal-400 mt-1">
            Gérez vos informations et paramètres d'affichage.
          </p>
        </div>
        <div className="flex gap-2">
          <Link
            href="/espace-membre/profil/apercu"
            className="inline-flex items-center h-9 px-4 rounded-md border border-neutral-200 bg-white text-sm font-medium text-charcoal-700 hover:border-neutral-300 transition-colors"
          >
            Aperçu public
          </Link>
          <Link
            href="/espace-membre/profil/confidentialite"
            className="inline-flex items-center h-9 px-4 rounded-md border border-neutral-200 bg-white text-sm font-medium text-charcoal-700 hover:border-neutral-300 transition-colors"
          >
            Confidentialité
          </Link>
        </div>
      </div>

      {/* Onglets */}
      <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden">
        {/* Barre d'onglets */}
        <div className="flex overflow-x-auto border-b border-neutral-200 scrollbar-none">
          {TABS.map((tab) => {
            const isActive = tab.id === activeTab;
            return (
              <Link
                key={tab.id}
                href={`/espace-membre/profil?tab=${tab.id}`}
                className={[
                  "flex-shrink-0 px-5 py-3.5 text-sm font-medium transition-colors border-b-2 -mb-px",
                  isActive
                    ? "border-rose-500 text-rose-700 bg-rose-50/50"
                    : "border-transparent text-charcoal-500 hover:text-charcoal-800 hover:bg-neutral-50",
                ].join(" ")}
                aria-selected={isActive}
                role="tab"
              >
                {tab.label}
              </Link>
            );
          })}
        </div>

        {/* Contenu de l'onglet */}
        <div className="p-6 sm:p-8">
          {activeTab === "base" && (
            <ProfileBasicForm profile={profile} />
          )}
          {activeTab === "localisation" && (
            <ProfileLocationForm profile={profile} />
          )}
          {activeTab === "professionnel" && (
            <ProfileProfessionalForm profile={profile} />
          )}
          {activeTab === "projets" && (
            <ProfileProjectsSection projects={projects ?? []} />
          )}
          {activeTab === "liens" && (
            <ProfileLinksForm profile={profile} />
          )}
        </div>
      </div>
    </div>
  );
}
