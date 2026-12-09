import type { Metadata } from "next";
import { Suspense } from "react";

import { getEvents } from "@/lib/queries/events";
import { EventCard } from "@/components/public/EventCard";
import { EvenementsFilters } from "@/components/public/EvenementsFilters";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Événements",
  description:
    "Découvrez les événements BWT — conférences, ateliers, rencontres et webinaires pour les femmes dans la tech au Bénin.",
};

type SearchParams = Promise<{
  status?: string;
  type?: string;
  page?: string;
}>;

const EVENT_TYPE_OPTIONS = [
  { value: "en_ligne",   label: "En ligne" },
  { value: "presentiel", label: "Présentiel" },
  { value: "hybride",    label: "Hybride" },
];

async function EvenementsGrid({
  status,
  type,
  page,
}: {
  status: "upcoming" | "past";
  type?: string;
  page?: number;
}) {
  const { events, total } = await getEvents({
    status,
    type,
    isAuthenticated: false,
    page,
    limit: 12,
  });

  const totalPages  = Math.ceil(total / 12);
  const currentPage = page ?? 1;

  if (events.length === 0) {
    const isUpcoming = status === "upcoming";
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-16 h-16 bg-neutral-100 rounded-full flex items-center justify-center mb-4">
          <span className="text-2xl" aria-hidden="true">📅</span>
        </div>
        <p className="font-display text-lg font-semibold text-charcoal-900 mb-2">
          {isUpcoming ? "Aucun événement programmé" : "Aucun événement passé"}
        </p>
        <p className="text-sm text-charcoal-400 max-w-xs">
          {isUpcoming
            ? "Consultez nos événements passés ou revenez bientôt."
            : "Les événements passés apparaîtront ici."}
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {events.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <nav className="mt-10 flex items-center justify-center gap-2" aria-label="Pagination">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => {
            const params = new URLSearchParams();
            params.set("status", status);
            if (type) params.set("type", type);
            if (p > 1) params.set("page", String(p));
            const href = `/evenements?${params.toString()}`;

            return (
              <a
                key={p}
                href={href}
                aria-label={`Page ${p}`}
                aria-current={p === currentPage ? "page" : undefined}
                className={[
                  "inline-flex items-center justify-center w-10 h-10 rounded-lg text-sm font-medium transition-colors",
                  p === currentPage
                    ? "bg-rose-500 text-white"
                    : "bg-white border border-neutral-200 text-charcoal-600 hover:border-rose-200 hover:text-rose-600",
                ].join(" ")}
              >
                {p}
              </a>
            );
          })}
        </nav>
      )}
    </>
  );
}

export default async function EvenementsPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;

  const status = (params.status === "past" ? "past" : "upcoming") as "upcoming" | "past";
  const type   = params.type?.trim() || undefined;
  const page   = params.page ? Math.max(1, parseInt(params.page, 10)) : 1;

  return (
    <>
      {/* En-tête */}
      <section className="bg-white border-b border-neutral-200 pt-10 pb-8">
        <div className="max-w-[1280px] mx-auto px-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-rose-500 mb-2">
            Rendez-vous
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-charcoal-900">
            Événements
          </h1>
          <p className="text-charcoal-400 mt-2 max-w-xl">
            Conférences, ateliers, webinaires et rencontres organisés par BWT et ses partenaires.
          </p>
        </div>
      </section>

      <div className="max-w-[1280px] mx-auto px-6 py-10">
        {/* Onglets À venir / Passés */}
        <div className="flex gap-1 p-1 bg-neutral-100 rounded-xl w-fit mb-8" role="tablist">
          {[
            { value: "upcoming", label: "À venir" },
            { value: "past",     label: "Passés" },
          ].map((tab) => {
            const isActive = status === tab.value;
            const href = `/evenements?status=${tab.value}${type ? `&type=${type}` : ""}`;
            return (
              <a
                key={tab.value}
                href={href}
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
              </a>
            );
          })}
        </div>

        {/* Filtres */}
        <Suspense fallback={null}>
          <EvenementsFilters typeOptions={EVENT_TYPE_OPTIONS} />
        </Suspense>

        {/* Grille */}
        <Suspense
          fallback={
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="bg-neutral-200 rounded-xl animate-pulse aspect-[4/3]" />
              ))}
            </div>
          }
        >
          <div className="mt-8">
            <EvenementsGrid status={status} type={type} page={page} />
          </div>
        </Suspense>

        {/* CTA */}
        <div className="mt-20 bg-rose-50 border border-rose-200 rounded-2xl p-10 text-center">
          <p className="font-display text-xl font-bold text-charcoal-900 mb-3">
            Vous avez raté un événement ?
          </p>
          <p className="text-sm text-charcoal-400 mb-6">
            En rejoignant BWT, recevez les annonces d'événements directement dans votre boîte mail.
          </p>
          <Button as="a" href="/rejoindre" variant="primary" size="md">
            Rejoindre BWT
          </Button>
        </div>
      </div>
    </>
  );
}
