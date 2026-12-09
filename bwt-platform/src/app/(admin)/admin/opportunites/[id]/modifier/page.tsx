import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getOpportunityBySlug } from "@/lib/queries/opportunities";
import { createClient } from "@/lib/supabase/server";
import { OpportunityForm } from "@/components/admin/OpportunityForm";
import { updateOpportunity } from "@/lib/actions/admin";
import type { Database } from "@/types/database";
import type { ActionResult } from "@/lib/actions/auth";

type Params = Promise<{ id: string }>;
type OpportunityRow = Database["public"]["Tables"]["opportunities"]["Row"];

export const metadata: Metadata = {
  title: "Modifier une opportunité — Admin",
  robots: { index: false },
};

export default async function ModifierOpportunitePage({ params }: { params: Params }) {
  const { id } = await params;

  const supabase = await createClient();
  const { data: opportunity } = await supabase
    .from("opportunities")
    .select("*")
    .eq("id", id)
    .single() as { data: OpportunityRow | null; error: unknown };

  if (!opportunity) notFound();

  const boundAction = async (prev: ActionResult | null, formData: FormData): Promise<ActionResult> => {
    "use server";
    return updateOpportunity(id, prev, formData);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/admin/opportunites" className="text-sm font-medium text-charcoal-400 hover:text-rose-600 transition-colors">
          ← Opportunités
        </Link>
        <span className="text-charcoal-200" aria-hidden="true">/</span>
        <h1 className="font-display text-xl font-bold text-charcoal-900 truncate max-w-md">
          {opportunity.title}
        </h1>
      </div>

      <div className="bg-white border border-neutral-200 rounded-2xl p-6 sm:p-8">
        <OpportunityForm opportunity={opportunity} action={boundAction} />
      </div>
    </div>
  );
}
