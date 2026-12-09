import type { Metadata } from "next";
import { Suspense } from "react";

import { getOpportunities } from "@/lib/queries/opportunities";
import { OPPORTUNITY_TYPE_LABELS } from "@/lib/constants/opportunity-types";
import { OpportunityCard } from "@/components/public/OpportunityCard";
import { OpportunityCardSkeleton } from "@/components/ui/Skeleton";
import { OpportunitesFilters } from "@/components/public/OpportunitesFilters";
import { Button } from "@/components/ui/Button";
import type { OpportunityType } from "@/types/database";

export const metadata: Metadata = {
  title: "Opportunités",
  description:
    "Emplois, stages, formations, bourses, hackathons — toutes les opportunités pour les femmes dans la tech au Bénin et en Afrique.",
};

type SearchParams = Promise<{
  type?: string;
  search?: string;
  country?: string;
  archives?: string;
  page?: string;
}>;

async function OpportunitesGrid({
  type,
  search,
  country,
  includeExpired,
  page,
}: {
  type?: OpportunityType;
  search?: string;
  country?: string;
  includeExpired?: boolean;
  page?: number;
}) {
  const { opportunities, total } = await getOpportunities({
    type,
    search,
    country,
    includeExpired,
    membersOnly: false,
    page,
    limit: 10,
  });

  const totalPages  = Math.ceil(total / 10);
  const currentPage = page ?? 1;

  if (opportunities.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-16 h-16 bg-neutral-100 rounded-full flex items-center justify-center mb-4">
          <span className="text-2xl" aria-hidden="true">📭</span>
        </div>
        <p className="font-display text-lg font-semibold text-charcoal-900 mb-2">
          Aucune opportunité trouvée
        </p>
        <p className="text-sm text-charcoal-400 max-w-xs">
          Aucune opportunité ne correspond à vos critères. Essayez de modifier vos filtres.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="flex flex-col gap-4">
        {opportunities.map((opp) => (
          <OpportunityCard key={opp.id} opportunity={opp} />
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <nav className="mt-10 flex items-center justify-center gap-2" aria-label="Pagination">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => {
            const params = new URLSearchParams();
            if (type)           params.set("type", type);
            if (search)         params.set("search", search);
            if (country)        params.set("country", country);
            if (includeExpired) params.set("archives", "1");
            if (p > 1)          params.set("page", String(p));
            const href = `/opportunites${params.toString() ? `?${params.toString()}` : ""}`;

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

export default async function OpportunitesPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;

  const type           = (params.type as OpportunityType) || undefined;
  const search         = params.search?.trim() || undefined;
  const country        = params.country?.trim() || undefined;
  const includeExpired = params.archives === "1";
  const page           = params.page ? Math.max(1, parseInt(params.page, 10)) : 1;

  const { total } = await getOpportunities({
    type,
    search,
    country,
    includeExpired,
    membersOnly: false,
    page,
    limit: 10,
  });

  const typeLabels = Object.entries(OPPORTUNITY_TYPE_LABELS) as [OpportunityType, string][];

  return (
    <>
      {/* En-tête */}
      <section className="bg-white border-b border-neutral-200 pt-10 pb-8">
        <div className="max-w-[1280px] mx-auto px-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-rose-500 mb-2">
            Pour avancer
          </p>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-charcoal-900">
                Opportunités
              </h1>
              <p className="text-charcoal-400 mt-2 max-w-xl">
                Emplois, stages, formations, bourses et hackathons — centralisés pour les femmes dans la tech.
              </p>
            </div>
            <p className="text-sm text-charcoal-400 flex-shrink-0">
              <span className="font-semibold text-charcoal-800">{total}</span>{" "}
              {total === 1 ? "opportunité" : "opportunités"}
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-[1280px] mx-auto px-6 py-10">
        {/* Bannière membres */}
        <div className="mb-8 bg-rose-50 border border-rose-200 rounded-xl px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-sm text-charcoal-700">
            <span className="font-semibold">Certaines opportunités sont réservées aux membres.</span>{" "}
            Connectez-vous ou rejoignez BWT pour y accéder.
          </p>
          <Button as="a" href="/rejoindre" variant="primary" size="sm" className="flex-shrink-0">
            Rejoindre BWT
          </Button>
        </div>

        {/* Filtres */}
        <Suspense fallback={null}>
          <OpportunitesFilters typeLabels={typeLabels} />
        </Suspense>

        {/* Liste */}
        <Suspense
          fallback={
            <div className="flex flex-col gap-4 mt-8">
              {Array.from({ length: 5 }).map((_, i) => (
                <OpportunityCardSkeleton key={i} />
              ))}
            </div>
          }
        >
          <div className="mt-8">
            <OpportunitesGrid
              type={type}
              search={search}
              country={country}
              includeExpired={includeExpired}
              page={page}
            />
          </div>
        </Suspense>
      </div>
    </>
  );
}
