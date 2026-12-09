import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";

import { createClient } from "@/lib/supabase/server";
import { getSavedOpportunities } from "@/lib/queries/opportunities";
import { OpportunityCard } from "@/components/public/OpportunityCard";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Mes opportunités sauvegardées",
  robots: { index: false },
};

export default async function OpportunitiesSauvegardees() {
  const supabase = await createClient();
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) redirect("/connexion");

  const saved = await getSavedOpportunities(session.user.id);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-charcoal-900">
            Mes sauvegardées
          </h1>
          <p className="text-sm text-charcoal-400 mt-1">
            {saved.length === 0
              ? "Aucune opportunité sauvegardée pour le moment."
              : `${saved.length} opportunité${saved.length !== 1 ? "s" : ""} sauvegardée${saved.length !== 1 ? "s" : ""}`}
          </p>
        </div>
        <Link
          href="/espace-membre/opportunites"
          className="text-sm font-medium text-rose-600 hover:text-rose-700 transition-colors"
        >
          ← Toutes les opportunités
        </Link>
      </div>

      {saved.length === 0 ? (
        <div className="bg-white border border-neutral-200 rounded-2xl flex flex-col items-center justify-center py-20 text-center px-6">
          <div className="w-16 h-16 bg-neutral-100 rounded-full flex items-center justify-center mb-5">
            <span className="text-2xl" aria-hidden="true">🔖</span>
          </div>
          <p className="font-display text-lg font-semibold text-charcoal-900 mb-2">
            Aucune opportunité sauvegardée
          </p>
          <p className="text-sm text-charcoal-400 max-w-sm mb-6">
            Sauvegardez des opportunités en cliquant sur l'icône marque-page
            depuis la liste des opportunités pour les retrouver ici.
          </p>
          <Button as="a" href="/espace-membre/opportunites" variant="primary" size="md">
            Explorer les opportunités
          </Button>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {saved.map((opp) => (
            <OpportunityCard key={opp.id} opportunity={opp} />
          ))}
        </div>
      )}
    </div>
  );
}
