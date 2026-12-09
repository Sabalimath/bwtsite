import type { Metadata } from "next";
import Link from "next/link";
import { PartnerForm } from "@/components/admin/PartnerForm";
import { upsertPartner } from "@/lib/actions/admin";
import type { ActionResult } from "@/lib/actions/auth";

export const metadata: Metadata = {
  title: "Ajouter un partenaire — Admin",
  robots: { index: false },
};

export default function NouveauPartenairePage() {
  const boundAction = async (prev: ActionResult | null, formData: FormData): Promise<ActionResult> => {
    "use server";
    return upsertPartner(null, prev, formData);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/admin/partenaires" className="text-sm font-medium text-charcoal-400 hover:text-rose-600 transition-colors">← Partenaires</Link>
        <span className="text-charcoal-200" aria-hidden="true">/</span>
        <h1 className="font-display text-xl font-bold text-charcoal-900">Ajouter un partenaire</h1>
      </div>
      <div className="bg-white border border-neutral-200 rounded-2xl p-6 sm:p-8">
        <PartnerForm action={boundAction} />
      </div>
    </div>
  );
}
