import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";
import { getAllMembers } from "@/lib/queries/members";
import { DOMAINS } from "@/lib/constants/domains";
import { MemberCard } from "@/components/public/MemberCard";
import { MemberCardSkeleton } from "@/components/ui/Skeleton";
import { MembresFilters } from "@/components/public/MembresFilters";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Annuaire des membres",
  robots: { index: false },
};

type SearchParams = Promise<{
  search?: string;
  domain?: string;
  country?: string;
  disponible?: string;
  page?: string;
}>;

async function MembresGrid({
  search, domain, country, availableOnly, page,
}: {
  search?: string; domain?: string; country?: string; availableOnly?: boolean; page?: number;
}) {
  const { members, total } = await getAllMembers({
    search, domain, country, availableOnly, page, limit: 24,
  });

  const totalPages  = Math.ceil(total / 24);
  const currentPage = page ?? 1;

  if (members.length === 0) {
    return (
      <div className="col-span-full flex flex-col items-center justify-center py-20 text-center">
        <div className="w-16 h-16 bg-neutral-100 rounded-full flex items-center justify-center mb-4">
          <span className="text-2xl" aria-hidden="true">🔍</span>
        </div>
        <p className="font-display text-lg font-semibold text-charcoal-900 mb-2">
          Aucun profil trouvé
        </p>
        <p className="text-sm text-charcoal-400">
          Modifiez vos filtres pour trouver des membres.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {members.map((member) => (
          <MemberCard key={member.id} member={member} />
        ))}
      </div>

      {totalPages > 1 && (
        <nav className="mt-10 flex items-center justify-center gap-2" aria-label="Pagination">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => {
            const params = new URLSearchParams();
            if (search)       params.set("search", search);
            if (domain)       params.set("domain", domain);
            if (country)      params.set("country", country);
            if (availableOnly) params.set("disponible", "1");
            if (p > 1)        params.set("page", String(p));
            const href = `/espace-membre/membres${params.toString() ? `?${params.toString()}` : ""}`;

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

export default async function MembresMembresPage({ searchParams }: { searchParams: SearchParams }) {
  const supabase = await createClient();
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) redirect("/connexion");

  const params      = await searchParams;
  const search      = params.search?.trim() || undefined;
  const domain      = params.domain?.trim() || undefined;
  const country     = params.country?.trim() || undefined;
  const availableOnly = params.disponible === "1";
  const page        = params.page ? Math.max(1, parseInt(params.page, 10)) : 1;

  const { total } = await getAllMembers({ search, domain, country, availableOnly, page, limit: 24 });

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-charcoal-900">
            Annuaire des membres
          </h1>
          <p className="text-sm text-charcoal-400 mt-1">
            <span className="font-semibold text-charcoal-700">{total}</span>{" "}
            {total === 1 ? "membre active" : "membres actives"}
          </p>
        </div>
      </div>

      {/* Filtres */}
      <Suspense fallback={null}>
        <div className="space-y-3">
          <MembresFilters domains={[...DOMAINS]} />

          {/* Filtre disponibilité — spécifique à l'espace membre */}
          <div>
            <Link
              href={
                availableOnly
                  ? `/espace-membre/membres${search || domain || country ? `?${new URLSearchParams({ ...(search && { search }), ...(domain && { domain }), ...(country && { country }) }).toString()}` : ""}`
                  : `/espace-membre/membres?disponible=1${search ? `&search=${search}` : ""}${domain ? `&domain=${domain}` : ""}${country ? `&country=${country}` : ""}`
              }
              className={[
                "inline-flex items-center gap-2 h-9 px-4 rounded-lg border text-xs font-medium transition-colors",
                availableOnly
                  ? "bg-success-50 border-success-500/40 text-success-700"
                  : "bg-white border-neutral-200 text-charcoal-600 hover:border-neutral-300",
              ].join(" ")}
            >
              <span className="w-2 h-2 rounded-full bg-success-500" aria-hidden="true" />
              Disponibles uniquement
              {availableOnly && " ×"}
            </Link>
          </div>
        </div>
      </Suspense>

      {/* Grille */}
      <Suspense
        fallback={
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, i) => <MemberCardSkeleton key={i} />)}
          </div>
        }
      >
        <MembresGrid
          search={search}
          domain={domain}
          country={country}
          availableOnly={availableOnly}
          page={page}
        />
      </Suspense>
    </div>
  );
}
