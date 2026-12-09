import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ProfilePrivacyForm } from "@/components/membre/ProfilePrivacyForm";
import type { Database } from "@/types/database";

export const metadata: Metadata = {
  title: "Confidentialité du profil",
  robots: { index: false },
};

type ProfileRow = Database["public"]["Tables"]["profiles"]["Row"];

export default async function ProfilConfidentialitePage() {
  const supabase = await createClient();
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) redirect("/connexion");

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", session.user.id)
    .single() as { data: ProfileRow | null; error: unknown };

  if (!profile) redirect("/connexion");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-charcoal-900">
          Confidentialité
        </h1>
        <p className="text-sm text-charcoal-400 mt-1">
          Contrôlez ce qui est visible publiquement sur votre profil.
        </p>
      </div>

      <div className="bg-white border border-neutral-200 rounded-2xl p-6 sm:p-8">
        <ProfilePrivacyForm profile={profile} />
      </div>
    </div>
  );
}
