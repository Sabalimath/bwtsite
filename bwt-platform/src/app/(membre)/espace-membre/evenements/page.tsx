import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import Link from "next/link";

import { createClient } from "@/lib/supabase/server";
import { getEvents } from "@/lib/queries/events";
import { EventCard } from "@/components/public/EventCard";

export const metadata: Metadata = {
  title: "Événements",
  robots: { index: false },
};

type SearchParams = Promise<{ status?: string }>;

async function EvenementsGrid({
  status,
}: {
  status: "upcoming" | "past";
}) {
  const { events } = await getEvents({
    status,
    isAuthenticated: true,
    limit: 24,
  });

  if (events.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-16 h-16 bg-neutral-100 rounded-full flex items-center justify-center mb-4">
          <span className="text-2xl" aria-hidden="true">📅</span>
        </div>
        <p className="font-display text-lg font-semibold text-charcoal-900 mb-2">
          {status === "upcoming" ? "Aucun événement à venir" : "Aucun événement passé"}
        </p>
        <p className="text-sm text-charcoal-400">
          {status === "upcoming"
            ? "De nouveaux événements seront annoncés prochainement."
            : "Les événements passés apparaîtront ici."}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {events.map((event) => (
        <EventCard key={event.id} event={event} />
      ))}
    </div>
  );
}

export default async function MembreEvenementsPage({ searchParams }: { searchParams: SearchParams }) {
  const supabase = await createClient();
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) redirect("/connexion");

  const params = await searchParams;
  const status = (params.status === "past" ? "past" : "upcoming") as "upcoming" | "past";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-charcoal-900">
          Événements
        </h1>
        <p className="text-sm text-charcoal-400 mt-1">
          Tous les événements BWT, y compris ceux réservés aux membres.
        </p>
      </div>

      {/* Onglets */}
      <div className="flex gap-1 p-1 bg-neutral-100 rounded-xl w-fit" role="tablist">
        {[
          { value: "upcoming", label: "À venir" },
          { value: "past",     label: "Passés" },
        ].map((tab) => {
          const isActive = status === tab.value;
          return (
            <Link
              key={tab.value}
              href={`/espace-membre/evenements?status=${tab.value}`}
              role="tab"
              aria-selected={isActive}
              className={[
                "inline-flex items-center h-9 px-5 rounded-lg text-sm font-medium transition-all",
                isActive
                  ? "bg-white text-charcoal-900 shadow-1"
                  : "text-charcoal-400 hover:text-charcoal-800",
              ].join(" ")}
            >
              {tab.label}
            </Link>
          );
        })}
      </div>

      <Suspense
        fallback={
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="bg-neutral-200 rounded-xl animate-pulse aspect-[4/3]" />
            ))}
          </div>
        }
      >
        <EvenementsGrid status={status} />
      </Suspense>
    </div>
  );
}
