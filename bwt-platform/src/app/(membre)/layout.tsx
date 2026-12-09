import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { MemberSidebar } from "@/components/membre/MemberSidebar";
import { MemberBottomBar } from "@/components/membre/MemberBottomBar";
import type { Database } from "@/types/database";

type ProfileRow = Database["public"]["Tables"]["profiles"]["Row"];

/** Calcule le % de complétion du profil (seuil : 60%) */
function computeProfileCompletion(profile: ProfileRow): number {
  const fields: (keyof ProfileRow)[] = [
    "first_name", "last_name", "title", "bio",
    "country", "experience_level",
    "linkedin_url",
  ];
  const domainsFilled = profile.domains.length > 0;
  const skillsFilled  = profile.skills.length > 0;

  let filled = 0;
  for (const f of fields) {
    if (profile[f]) filled++;
  }
  if (domainsFilled) filled++;
  if (skillsFilled)  filled++;

  return Math.round((filled / (fields.length + 2)) * 100);
}

export default async function MembreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session) {
    redirect("/connexion");
  }

  // Récupérer le profil pour l'indicateur de complétion
  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", session.user.id)
    .single() as { data: ProfileRow | null; error: unknown };

  const profileIncomplete =
    profile ? computeProfileCompletion(profile) < 60 : false;

  return (
    <div className="min-h-screen bg-neutral-100 flex flex-col lg:flex-row">
      {/* Sidebar desktop */}
      <div className="hidden lg:flex lg:flex-shrink-0 lg:sticky lg:top-0 lg:h-screen">
        <MemberSidebar profileIncomplete={profileIncomplete} />
      </div>

      {/* Contenu principal */}
      <main className="flex-1 min-w-0 pb-16 lg:pb-0">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 py-8">
          {children}
        </div>
      </main>

      {/* Bottom bar mobile */}
      <MemberBottomBar profileIncomplete={profileIncomplete} />
    </div>
  );
}
