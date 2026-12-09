import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { PartnerForm } from "@/components/admin/PartnerForm";
import { upsertPartner } from "@/lib/actions/admin";
import type { Database } from "@/types/database";
import type { ActionResult } from "@/lib/actions/auth";

type Params = Promise<{ id: string }>;
type PartnerRow = Database["public"]["Tables"]["partners"]["Row"];

export const metadata: Metadata = {
  title: "Modifier un partenaire — Admin",
  robots: { index: false },
};

export default async function ModifierPartenairePage({ params }: { params: Params }) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: partner } = await supabase
    .from("partners")
    .select("*")
    .eq("id", id)
    .single() as { data: PartnerRow | null; error: unknown };

  if (!partner) notFound();

  const boundAction = async (prev: ActionResult | null, formData: FormData): Promise<ActionResult> => {
    "use server";
    return upsertPartner(id, prev, formData);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/admin/partenaires" className="text-sm font-medium text-charcoal-400 hover:text-rose-600 transition-colors">← Partenaires</Link>
        <span className="text-charcoal-200" aria-hidden="true">/</span>
        <h1 className="font-display text-xl font-bold text-charcoal-900">{partner.name}</h1>
      </div>
      <div className="bg-white border border-neutral-200 rounded-2xl p-6 sm:p-8">
        <PartnerForm partner={partner} action={boundAction} />
      </div>
    </div>
  );
}
