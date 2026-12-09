import type { Metadata } from "next";
import Link from "next/link";
import { EventForm } from "@/components/admin/EventForm";
import { createEvent } from "@/lib/actions/admin";

export const metadata: Metadata = {
  title: "Créer un événement — Admin",
  robots: { index: false },
};

export default function NouvelEvenementPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/admin/evenements" className="text-sm font-medium text-charcoal-400 hover:text-rose-600 transition-colors">← Événements</Link>
        <span className="text-charcoal-200" aria-hidden="true">/</span>
        <h1 className="font-display text-xl font-bold text-charcoal-900">Créer un événement</h1>
      </div>
      <div className="bg-white border border-neutral-200 rounded-2xl p-6 sm:p-8">
        <EventForm action={createEvent} />
      </div>
    </div>
  );
}
