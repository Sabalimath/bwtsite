import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import Link from "next/link";

import { createClient } from "@/lib/supabase/server";
import { getOpportunities } from "@/lib/queries/opportunities";
import { OPPORTUNITY_TYPE_LABELS } from "@/lib/constants/opportunity-types";
import { OpportunityCard } from "@/components/public/OpportunityCard";
import { OpportunityCardSkeleton } from "@/components/ui/Skeleton";
import { OpportunitesFilters } from "@/components/public/OpportunitesFilters";
import type { OpportunityType } from "@/types/database";

export const metadata: Metadata = {
  title: "Opportunités",
  robots: { index: false },
};

type SearchParams = Promise<{
  type?: string;
  search?: string;
  country?: string;
  archives?: string;
  page?: string;
}>;

async function OpportunitesGrid({
  type, search, country, includeExpired, page,
}: {
  type?: OpportunityType; search?: string; country?: string; includeExpired?: boolean; page?: number;
}) {
  const { opportunities, total } = await getOpportunities({
    type, search, country, includeExpired,
    membersOnly: true, // Vue membre : toutes visibles
    page, limit: 10,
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
        <p className="text-sm text-charcoal-400">Modifiez vos filtres.</p>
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
      {totalPages > 1 && (
        <nav className="mt-10 flex items-center justify-center gap-2" aria-label="Pagination">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => {
            const params = new URLSearchParams();
            if (type)           params.set("type", type);
            if (search)         params.set("search", search);
            if (country)        params.set("country", country);
            if (includeExpired) params.set("archives", "1");
            if (p > 1)          params.set("page", String(p));
            const href = `/espace-membre/opportunites${params.toString() ? `?${params.toString()}` : ""}`;

            return (
              <Link
                key={p}
                href={href}
                aria-current={p === currentPage ? "page" : undefined}
                className={[
                  "inline-flex items-center justify-center w-10 h-10 rounded-lg text-sm font-medium transition-colors",
                  p === currentPage
                    ? "bg-rose-500 text-white"
                    : "bg-white border border-neutral-200 text-charcoal-600 hover:border-rose-200 hover:text-rose-600",
                ].join(" ")}
              >
                {p}
              </Link>
            );
          })}
        </nav>
      )}
    </>
  );
}

export default async function MembreOpportunitesPage({ searchParams }: { searchParams: SearchParams }) {
  const supabase = await createClient();
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) redirect("/connexion");

  const params        = await searchParams;
  const type          = (params.type as OpportunityType) || undefined;
  const search        = params.search?.trim() || undefined;
  const country       = params.country?.trim() || undefined;
  const includeExpired = params.archives === "1";
  const page          = params.page ? Math.max(1, parseInt(params.page, 10)) : 1;

  const { total } = await getOpportunities({
    type, search, country, includeExpired,
    membersOnly: true, page, limit: 10,
  });

  const typeLabels = Object.entries(OPPORTUNITY_TYPE_LABELS) as [OpportunityType, string][];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-charcoal-900">
            Opportunités
          </h1>
          <p className="text-sm text-charcoal-400 mt-1">
            <span className="font-semibold text-charcoal-700">{total}</span>{" "}
            opportunité{total !== 1 ? "s" : ""} disponible{total !== 1 ? "s" : ""}
          </p>
        </div>
        <Link
          href="/espace-membre/opportunites/sauvegardees"
          className="inline-flex items-center gap-2 h-9 px-4 rounded-lg border border-neutral-200 bg-white text-sm font-medium text-charcoal-700 hover:border-rose-200 hover:text-rose-700 transition-colors"
        >
          Mes sauvegardées →
        </Link>
      </div>

      <Suspense fallback={null}>
        <OpportunitesFilters typeLabels={typeLabels} />
      </Suspense>

      <Suspense
        fallback={
          <div className="flex flex-col gap-4">
            {Array.from({ length: 5 }).map((_, i) => <OpportunityCardSkeleton key={i} />)}
          </div>
        }
      >
        <OpportunitesGrid
          type={type}
          search={search}
          country={country}
          includeExpired={includeExpired}
          page={page}
        />
      </Suspense>
    </div>
  );
}
