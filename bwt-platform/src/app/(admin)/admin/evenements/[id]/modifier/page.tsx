import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { EventForm } from "@/components/admin/EventForm";
import { updateEvent } from "@/lib/actions/admin";
import type { Database } from "@/types/database";
import type { ActionResult } from "@/lib/actions/auth";

type Params = Promise<{ id: string }>;
type EventRow = Database["public"]["Tables"]["events"]["Row"];

export const metadata: Metadata = {
  title: "Modifier un événement — Admin",
  robots: { index: false },
};

export default async function ModifierEvenementPage({ params }: { params: Params }) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: event } = await supabase
    .from("events")
    .select("*")
    .eq("id", id)
    .single() as { data: EventRow | null; error: unknown };

  if (!event) notFound();

  const boundAction = async (prev: ActionResult | null, formData: FormData): Promise<ActionResult> => {
    "use server";
    return updateEvent(id, prev, formData);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/admin/evenements" className="text-sm font-medium text-charcoal-400 hover:text-rose-600 transition-colors">← Événements</Link>
        <span className="text-charcoal-200" aria-hidden="true">/</span>
        <h1 className="font-display text-xl font-bold text-charcoal-900 truncate max-w-md">{event.title}</h1>
      </div>
      <div className="bg-white border border-neutral-200 rounded-2xl p-6 sm:p-8">
        <EventForm event={event} action={boundAction} />
      </div>
    </div>
  );
}
