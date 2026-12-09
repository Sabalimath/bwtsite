import type { Metadata } from "next";
import Link from "next/link";
import { getOpportunities } from "@/lib/queries/opportunities";
import { OpportunityBadge } from "@/components/ui/Badge";
import { formatDateShort, isExpired, isUrgent } from "@/lib/utils/date";
import { DeleteOpportunityButton } from "@/components/admin/DeleteOpportunityButton";
import type { OpportunityType } from "@/types/database";

export const metadata: Metadata = {
  title: "Opportunités — Admin",
  robots: { index: false },
};

type SearchParams = Promise<{ search?: string; type?: string; archives?: string; page?: string }>;

export default async function AdminOpportunitesPage({ searchParams }: { searchParams: SearchParams }) {
  const params         = await searchParams;
  const search         = params.search?.trim() || undefined;
  const type           = (params.type as OpportunityType) || undefined;
  const includeExpired = params.archives === "1";
  const page           = params.page ? Math.max(1, parseInt(params.page, 10)) : 1;

  const { opportunities, total } = await getOpportunities({
    type, search, includeExpired, membersOnly: true, page, limit: 20,
  });
  const totalPages = Math.ceil(total / 20);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-charcoal-900">Opportunités</h1>
          <p className="text-sm text-charcoal-400 mt-1">
            <span className="font-semibold text-charcoal-700">{total}</span> opportunité{total !== 1 ? "s" : ""}
          </p>
        </div>
        <Link
          href="/admin/opportunites/nouvelle"
          className="inline-flex items-center h-10 px-4 rounded-lg bg-rose-500 text-white text-sm font-medium hover:bg-rose-600 transition-colors flex-shrink-0"
        >
          + Créer une opportunité
        </Link>
      </div>

      {/* Filtres */}
      <div className="flex flex-wrap gap-3 items-center">
        <form method="GET" action="/admin/opportunites" className="flex gap-2 flex-wrap">
          <input
            type="search"
            name="search"
            defaultValue={search}
            placeholder="Rechercher…"
            className="h-9 px-3 rounded-lg border border-neutral-200 bg-white text-sm text-charcoal-800 focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500 transition-colors"
          />
          <label className="flex items-center gap-2 h-9 px-3 rounded-lg border border-neutral-200 bg-white text-xs text-charcoal-600 cursor-pointer">
            <input type="checkbox" name="archives" value="1" defaultChecked={includeExpired} className="accent-rose-500" />
            Archives
          </label>
          <button type="submit" className="h-9 px-4 rounded-lg bg-rose-500 text-white text-sm font-medium hover:bg-rose-600 transition-colors">
            Filtrer
          </button>
        </form>
      </div>

      {/* Tableau */}
      <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden">
        {opportunities.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-charcoal-400 text-sm">Aucune opportunité trouvée.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-neutral-200 bg-neutral-50">
                  <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-charcoal-400">Type</th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-charcoal-400">Titre</th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-charcoal-400 hidden md:table-cell">Date limite</th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-charcoal-400 hidden lg:table-cell">Visibilité</th>
                  <th className="px-5 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-charcoal-400">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {opportunities.map((opp) => {
                  const expired = isExpired(opp.deadline);
                  const urgent  = isUrgent(opp.deadline);
                  return (
                    <tr key={opp.id} className={`hover:bg-neutral-50 transition-colors ${expired ? "opacity-60" : ""}`}>
                      <td className="px-5 py-4">
                        <OpportunityBadge type={opp.type} />
                      </td>
                      <td className="px-5 py-4">
                        <p className="font-medium text-charcoal-900 truncate max-w-[200px]">{opp.title}</p>
                        <p className="text-xs text-charcoal-400">{opp.organization}</p>
                      </td>
                      <td className="px-5 py-4 hidden md:table-cell">
                        <span className={`text-xs font-medium ${expired ? "text-charcoal-200" : urgent ? "text-warning-700" : "text-charcoal-600"}`}>
                          {expired ? "Expirée — " : ""}{formatDateShort(opp.deadline)}
                        </span>
                      </td>
                      <td className="px-5 py-4 hidden lg:table-cell">
                        <span className={`text-xs font-medium ${opp.is_members_only ? "text-rose-600" : "text-success-700"}`}>
                          {opp.is_members_only ? "Membres" : "Publique"}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <Link
                            href={`/admin/opportunites/${opp.id}/modifier`}
                            className="inline-flex items-center h-8 px-3 rounded-md bg-neutral-100 text-charcoal-700 text-xs font-medium hover:bg-neutral-200 transition-colors"
                          >
                            Modifier
                          </Link>
                          <DeleteOpportunityButton opportunityId={opp.id} />
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <nav className="flex items-center justify-center gap-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => {
            const qp = new URLSearchParams();
            if (search)         qp.set("search", search);
            if (includeExpired) qp.set("archives", "1");
            if (p > 1)          qp.set("page", String(p));
            return (
              <Link
                key={p}
                href={`/admin/opportunites${qp.toString() ? `?${qp.toString()}` : ""}`}
                aria-current={p === page ? "page" : undefined}
                className={[
                  "inline-flex items-center justify-center w-10 h-10 rounded-lg text-sm font-medium transition-colors",
                  p === page ? "bg-rose-500 text-white" : "bg-white border border-neutral-200 text-charcoal-600 hover:border-rose-200",
                ].join(" ")}
              >
                {p}
              </Link>
            );
          })}
        </nav>
      )}
    </div>
  );
}
