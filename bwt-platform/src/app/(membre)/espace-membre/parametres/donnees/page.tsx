import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { DataSettingsActions } from "@/components/membre/DataSettingsActions";

export const metadata: Metadata = {
  title: "Mes données",
  robots: { index: false },
};

export default async function ParametresDonneesPage() {
  const supabase = await createClient();
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) redirect("/connexion");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-charcoal-900">
          Mes données
        </h1>
        <p className="text-sm text-charcoal-400 mt-1">
          Gérez vos données personnelles conformément à votre droit à la portabilité et à l'effacement.
        </p>
      </div>

      <div className="bg-white border border-neutral-200 rounded-2xl p-6 sm:p-8">
        <DataSettingsActions />
      </div>
    </div>
  );
}
