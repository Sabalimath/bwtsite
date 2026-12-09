import type { Metadata } from "next";
import Link from "next/link";
import { OpportunityForm } from "@/components/admin/OpportunityForm";
import { createOpportunity } from "@/lib/actions/admin";

export const metadata: Metadata = {
  title: "Créer une opportunité — Admin",
  robots: { index: false },
};

export default function NouvelleOpportunitePage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/admin/opportunites" className="text-sm font-medium text-charcoal-400 hover:text-rose-600 transition-colors">
          ← Opportunités
        </Link>
        <span className="text-charcoal-200" aria-hidden="true">/</span>
        <h1 className="font-display text-xl font-bold text-charcoal-900">Créer une opportunité</h1>
      </div>

      <div className="bg-white border border-neutral-200 rounded-2xl p-6 sm:p-8">
        <OpportunityForm action={createOpportunity} />
      </div>
    </div>
  );
}
