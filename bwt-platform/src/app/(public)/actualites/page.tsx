import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";

import { getArticles } from "@/lib/queries/articles";
import { ActualitesFilters } from "@/components/public/ActualitesFilters";
import { Button } from "@/components/ui/Button";
import { formatDateShort } from "@/lib/utils/date";
import type { ArticleType } from "@/types/database";

export const metadata: Metadata = {
  title: "Actualités",
  description:
    "Actualités BWT, portraits de membres, ressources et témoignages de femmes dans la tech au Bénin.",
};

type SearchParams = Promise<{
  type?: string;
  search?: string;
  page?: string;
}>;

const ARTICLE_TYPE_LABELS: Record<ArticleType, string> = {
  actualite:  "Actualité BWT",
  portrait:   "Portrait",
  ressource:  "Ressource",
  temoignage: "Témoignage",
};

const ARTICLE_TYPE_BADGE: Record<ArticleType, string> = {
  actualite:  "bg-rose-50 text-rose-700",
  portrait:   "bg-[#EDE9FE] text-[#5B21B6]",
  ressource:  "bg-[#ECFDF5] text-[#065F46]",
  temoignage: "bg-[#FEF9C3] text-[#713F12]",
};

async function ActualitesGrid({
  type,
  search,
  page,
}: {
  type?: ArticleType;
  search?: string;
  page?: number;
}) {
  const { articles, total } = await getArticles({ type, search, page, limit: 12 });
  const totalPages  = Math.ceil(total / 12);
  const currentPage = page ?? 1;

  if (articles.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-16 h-16 bg-neutral-100 rounded-full flex items-center justify-center mb-4">
          <span className="text-2xl" aria-hidden="true">📰</span>
        </div>
        <p className="font-display text-lg font-semibold text-charcoal-900 mb-2">
          Aucun article trouvé
        </p>
        <p className="text-sm text-charcoal-400">
          Revenez bientôt — de nouveaux contenus arrivent régulièrement.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.map((article) => {
          const articleType = article.type as ArticleType;
          const badgeClass  = ARTICLE_TYPE_BADGE[articleType] ?? "bg-neutral-100 text-charcoal-600";
          const typeLabel   = ARTICLE_TYPE_LABELS[articleType] ?? article.type;

          return (
            <Link
              key={article.id}
              href={`/actualites/${article.slug}`}
              className="group bg-white border border-neutral-200 rounded-xl overflow-hidden shadow-1 hover:shadow-2 hover:border-rose-200 transition-all duration-200 hover:-translate-y-0.5 flex flex-col"
            >
              {/* Cover */}
              <div className="bg-charcoal-800 aspect-video flex items-center justify-center relative overflow-hidden flex-shrink-0">
                {article.cover_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={article.cover_url}
                    alt={article.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-br from-charcoal-800 to-charcoal-900" />
                    <p className="relative z-10 font-display text-xl font-bold text-white/30">
                      BWT<span className="text-rose-400/40">.</span>
                    </p>
                  </>
                )}
              </div>

              {/* Contenu */}
              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${badgeClass}`}>
                    {typeLabel}
                  </span>
                </div>

                <h2 className="font-display text-base font-semibold text-charcoal-900 mb-2 group-hover:text-rose-600 transition-colors line-clamp-2">
                  {article.title}
                </h2>

                {article.excerpt && (
                  <p className="text-sm text-charcoal-400 leading-relaxed line-clamp-2 mb-4 flex-1">
                    {article.excerpt}
                  </p>
                )}

                <div className="flex items-center justify-between mt-auto pt-3 border-t border-neutral-100">
                  {article.author ? (
                    <span className="text-xs text-charcoal-400">
                      {article.author.first_name} {article.author.last_name}
                    </span>
                  ) : (
                    <span className="text-xs text-charcoal-400">BWT</span>
                  )}
                  {article.published_at && (
                    <span className="text-xs text-charcoal-400">
                      {formatDateShort(article.published_at)}
                    </span>
                  )}
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <nav className="mt-10 flex items-center justify-center gap-2" aria-label="Pagination">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => {
            const params = new URLSearchParams();
            if (type)   params.set("type", type);
            if (search) params.set("search", search);
            if (p > 1)  params.set("page", String(p));
            const href = `/actualites${params.toString() ? `?${params.toString()}` : ""}`;

            return (
              <a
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
              </a>
            );
          })}
        </nav>
      )}
    </>
  );
}

export default async function ActualitesPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;

  const type   = (params.type as ArticleType) || undefined;
  const search = params.search?.trim() || undefined;
  const page   = params.page ? Math.max(1, parseInt(params.page, 10)) : 1;

  const typeOptions = Object.entries(ARTICLE_TYPE_LABELS) as [ArticleType, string][];

  return (
    <>
      {/* En-tête */}
      <section className="bg-white border-b border-neutral-200 pt-10 pb-8">
        <div className="max-w-[1280px] mx-auto px-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-rose-500 mb-2">
            La vie de BWT
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-charcoal-900">
            Actualités
          </h1>
          <p className="text-charcoal-400 mt-2 max-w-xl">
            Portraits de membres, ressources, témoignages et nouvelles de la communauté BWT.
          </p>
        </div>
      </section>

      <div className="max-w-[1280px] mx-auto px-6 py-10">
        {/* Filtres */}
        <Suspense fallback={null}>
          <ActualitesFilters typeOptions={typeOptions} />
        </Suspense>

        {/* Grille */}
        <Suspense
          fallback={
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="bg-neutral-200 rounded-xl animate-pulse h-72" />
              ))}
            </div>
          }
        >
          <div className="mt-8">
            <ActualitesGrid type={type} search={search} page={page} />
          </div>
        </Suspense>
      </div>
    </>
  );
}
