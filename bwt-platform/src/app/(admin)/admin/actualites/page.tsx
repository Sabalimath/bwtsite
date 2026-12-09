import type { Metadata } from "next";
import Link from "next/link";
import { getArticles } from "@/lib/queries/articles";
import { ArticleStatusBadge } from "@/components/ui/Badge";
import { formatDateShort } from "@/lib/utils/date";

export const metadata: Metadata = {
  title: "Actualités — Admin",
  robots: { index: false },
};

type SearchParams = Promise<{ page?: string }>;

const ARTICLE_TYPE_LABELS: Record<string, string> = {
  actualite:  "Actualité",
  portrait:   "Portrait",
  ressource:  "Ressource",
  temoignage: "Témoignage",
};

export default async function AdminActualitesPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const page   = params.page ? Math.max(1, parseInt(params.page, 10)) : 1;

  // Inclure brouillons — on query sans filtre status
  const supabase = (await import("@/lib/supabase/server")).createClient;
  const client   = await supabase();
  const { data: articles, count } = await client
    .from("articles")
    .select("id, title, type, status, published_at, created_at", { count: "exact" })
    .order("created_at", { ascending: false })
    .range((page - 1) * 20, page * 20 - 1) as {
      data: { id: string; title: string; type: string; status: string; published_at: string | null; created_at: string }[] | null;
      count: number | null;
    };

  const total      = count ?? 0;
  const totalPages = Math.ceil(total / 20);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-charcoal-900">Actualités</h1>
          <p className="text-sm text-charcoal-400 mt-1">
            <span className="font-semibold text-charcoal-700">{total}</span> article{total !== 1 ? "s" : ""}
          </p>
        </div>
        <Link
          href="/admin/actualites/nouvel-article"
          className="inline-flex items-center h-10 px-4 rounded-lg bg-rose-500 text-white text-sm font-medium hover:bg-rose-600 transition-colors flex-shrink-0"
        >
          + Rédiger un article
        </Link>
      </div>

      <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden">
        {!articles || articles.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-charcoal-400 text-sm">Aucun article.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-neutral-200 bg-neutral-50">
                  <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-charcoal-400">Titre</th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-charcoal-400 hidden md:table-cell">Type</th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-charcoal-400 hidden lg:table-cell">Date</th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-charcoal-400">Statut</th>
                  <th className="px-5 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-charcoal-400">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {articles.map((article) => (
                  <tr key={article.id} className="hover:bg-neutral-50 transition-colors">
                    <td className="px-5 py-4">
                      <p className="font-medium text-charcoal-900 truncate max-w-[250px]">{article.title}</p>
                    </td>
                    <td className="px-5 py-4 text-xs text-charcoal-600 hidden md:table-cell">
                      {ARTICLE_TYPE_LABELS[article.type] ?? article.type}
                    </td>
                    <td className="px-5 py-4 text-xs text-charcoal-400 hidden lg:table-cell">
                      {article.published_at ? formatDateShort(article.published_at) : formatDateShort(article.created_at)}
                    </td>
                    <td className="px-5 py-4">
                      <ArticleStatusBadge status={article.status as "draft" | "published"} />
                    </td>
                    <td className="px-5 py-4 text-right">
                      <Link
                        href={`/admin/actualites/${article.id}/modifier`}
                        className="inline-flex items-center h-8 px-3 rounded-md bg-neutral-100 text-charcoal-700 text-xs font-medium hover:bg-neutral-200 transition-colors"
                      >
                        {article.status === "draft" ? "Continuer" : "Modifier"}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {totalPages > 1 && (
        <nav className="flex items-center justify-center gap-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <Link
              key={p}
              href={`/admin/actualites?page=${p}`}
              aria-current={p === page ? "page" : undefined}
              className={[
                "inline-flex items-center justify-center w-10 h-10 rounded-lg text-sm font-medium transition-colors",
                p === page ? "bg-rose-500 text-white" : "bg-white border border-neutral-200 text-charcoal-600 hover:border-rose-200",
              ].join(" ")}
            >
              {p}
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}
