import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { getPublicMembers } from "@/lib/queries/members";
import { DOMAINS } from "@/lib/constants/domains";
import { MemberCard } from "@/components/public/MemberCard";
import { MemberCardSkeleton } from "@/components/ui/Skeleton";
import { MembresFilters } from "@/components/public/MembresFilters";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Nos membres",
  description:
    "Découvrez les femmes béninoises dans la tech — développeuses, designers, data scientists, entrepreneures et bien plus.",
};

type SearchParams = Promise<{
  search?: string;
  domain?: string;
  country?: string;
  page?: string;
}>;

async function MembresGrid({
  search,
  domain,
  country,
  page,
}: {
  search?: string;
  domain?: string;
  country?: string;
  page?: number;
}) {
  const { members, total } = await getPublicMembers({
    search,
    domain,
    country,
    page,
    limit: 24,
  });

  const totalPages = Math.ceil(total / 24);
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
        <p className="text-sm text-charcoal-400 max-w-xs">
          Aucun profil ne correspond à vos critères. Essayez de modifier vos filtres.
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

      {/* Pagination */}
      {totalPages > 1 && (
        <nav
          className="mt-10 flex items-center justify-center gap-2"
          aria-label="Pagination"
        >
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => {
            const params = new URLSearchParams();
            if (search) params.set("search", search);
            if (domain) params.set("domain", domain);
            if (country) params.set("country", country);
            if (p > 1) params.set("page", String(p));
            const href = `/membres${params.toString() ? `?${params.toString()}` : ""}`;

            return (
              <Link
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
              </Link>
            );
          })}
        </nav>
      )}
    </>
  );
}

export default async function MembresPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const search = params.search?.trim() || undefined;
  const domain = params.domain?.trim() || undefined;
  const country = params.country?.trim() || undefined;
  const page = params.page ? Math.max(1, parseInt(params.page, 10)) : 1;

  // Compteur total pour l'en-tête
  const { total } = await getPublicMembers({ search, domain, country, page, limit: 24 });

  return (
    <>
      {/* En-tête */}
      <section className="bg-white border-b border-neutral-200 pt-10 pb-8">
        <div className="max-w-[1280px] mx-auto px-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-rose-500 mb-2">
            La communauté
          </p>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-charcoal-900">
              Nos membres
            </h1>
            <p className="text-sm text-charcoal-400">
              <span className="font-semibold text-charcoal-800">{total}</span>{" "}
              {total === 1 ? "profil public" : "profils publics"}
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-[1280px] mx-auto px-6 py-10">
        {/* Filtres */}
        <Suspense fallback={null}>
          <MembresFilters domains={[...DOMAINS]} />
        </Suspense>

        {/* Grille */}
        <Suspense
          fallback={
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">
              {Array.from({ length: 6 }).map((_, i) => (
                <MemberCardSkeleton key={i} />
              ))}
            </div>
          }
        >
          <div className="mt-8">
            <MembresGrid
              search={search}
              domain={domain}
              country={country}
              page={page}
            />
          </div>
        </Suspense>

        {/* CTA bas de page */}
        <div className="mt-20 bg-charcoal-900 rounded-2xl p-10 text-center relative overflow-hidden">
          <div
            className="absolute top-0 right-0 w-64 h-64 bg-rose-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"
            aria-hidden="true"
          />
          <div className="relative">
            <p className="font-display text-2xl font-bold text-white mb-3">
              Vous souhaitez apparaître ici ?
            </p>
            <p className="text-white/50 text-sm mb-6">
              Rejoignez BWT et créez votre profil professionnel public.
            </p>
            <Button as="a" href="/rejoindre" variant="primary" size="lg">
              Rejoindre BWT
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
