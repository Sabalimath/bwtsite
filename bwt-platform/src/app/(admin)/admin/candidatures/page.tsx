import type { Metadata } from "next";
import Link from "next/link";
import { getCandidatures } from "@/lib/queries/admin";
import { CandidatureStatusBadge } from "@/components/ui/Badge";
import { formatDateShort } from "@/lib/utils/date";
import type { CandidatureStatus } from "@/types/database";

export const metadata: Metadata = {
  title: "Candidatures — Admin",
  robots: { index: false },
};

type SearchParams = Promise<{
  status?: string;
  search?: string;
  page?: string;
}>;

const STATUS_OPTIONS: { value: CandidatureStatus | ""; label: string }[] = [
  { value: "",         label: "Toutes" },
  { value: "pending",  label: "En attente" },
  { value: "on_hold",  label: "En attente d'info" },
  { value: "approved", label: "Validées" },
  { value: "rejected", label: "Rejetées" },
];

export default async function AdminCandidaturesPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const status = (params.status as CandidatureStatus) || undefined;
  const search = params.search?.trim() || undefined;
  const page   = params.page ? Math.max(1, parseInt(params.page, 10)) : 1;

  const { candidatures, total } = await getCandidatures({ status, search, page, limit: 20 });
  const totalPages = Math.ceil(total / 20);

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-charcoal-900">
            Candidatures
          </h1>
          <p className="text-sm text-charcoal-400 mt-1">
            <span className="font-semibold text-charcoal-700">{total}</span>{" "}
            candidature{total !== 1 ? "s" : ""}
          </p>
        </div>
      </div>

      {/* Filtres */}
      <div className="flex flex-wrap gap-3 items-center">
        {/* Filtre statut */}
        <div className="flex gap-1 p-1 bg-neutral-100 rounded-xl flex-wrap">
          {STATUS_OPTIONS.map((opt) => {
            const isActive = (status ?? "") === opt.value;
            const href = `/admin/candidatures${opt.value ? `?status=${opt.value}` : ""}${search ? `${opt.value ? "&" : "?"}search=${search}` : ""}`;
            return (
              <Link
                key={opt.value}
                href={href}
                className={[
                  "inline-flex items-center h-8 px-4 rounded-lg text-xs font-medium transition-all",
                  isActive
                    ? "bg-white text-charcoal-900 shadow-1"
                    : "text-charcoal-400 hover:text-charcoal-800",
                ].join(" ")}
              >
                {opt.label}
              </Link>
            );
          })}
        </div>

        {/* Recherche */}
        <form method="GET" action="/admin/candidatures" className="flex gap-2">
          {status && <input type="hidden" name="status" value={status} />}
          <input
            type="search"
            name="search"
            defaultValue={search}
            placeholder="Rechercher nom, email…"
            className="h-9 px-3 rounded-lg border border-neutral-200 bg-white text-sm text-charcoal-800 placeholder:text-charcoal-200 focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500 transition-colors"
          />
          <button
            type="submit"
            className="h-9 px-4 rounded-lg bg-rose-500 text-white text-sm font-medium hover:bg-rose-600 transition-colors"
          >
            Rechercher
          </button>
        </form>
      </div>

      {/* Tableau */}
      <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden">
        {candidatures.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-charcoal-400 text-sm">Aucune candidature trouvée.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-neutral-200 bg-neutral-50">
                  <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-charcoal-400">Date</th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-charcoal-400">Candidate</th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-charcoal-400 hidden sm:table-cell">Domaine</th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-charcoal-400 hidden md:table-cell">Pays</th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-charcoal-400">Statut</th>
                  <th className="px-5 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-charcoal-400">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {candidatures.map((c) => (
                  <tr key={c.id} className="hover:bg-neutral-50 transition-colors">
                    <td className="px-5 py-4 text-xs text-charcoal-400 whitespace-nowrap">
                      {formatDateShort(c.created_at)}
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-medium text-charcoal-900">
                        {c.first_name} {c.last_name}
                      </p>
                      <p className="text-xs text-charcoal-400">{c.email}</p>
                    </td>
                    <td className="px-5 py-4 text-charcoal-600 hidden sm:table-cell">{c.domain}</td>
                    <td className="px-5 py-4 text-charcoal-600 hidden md:table-cell">{c.country}</td>
                    <td className="px-5 py-4">
                      <CandidatureStatusBadge status={c.status} />
                    </td>
                    <td className="px-5 py-4 text-right">
                      <Link
                        href={`/admin/candidatures/${c.id}`}
                        className="inline-flex items-center h-8 px-3 rounded-md bg-rose-50 text-rose-700 text-xs font-medium hover:bg-rose-100 transition-colors"
                      >
                        Voir
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <nav className="flex items-center justify-center gap-2" aria-label="Pagination">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => {
            const qp = new URLSearchParams();
            if (status) qp.set("status", status);
            if (search) qp.set("search", search);
            if (p > 1)  qp.set("page", String(p));
            return (
              <Link
                key={p}
                href={`/admin/candidatures${qp.toString() ? `?${qp.toString()}` : ""}`}
                aria-current={p === page ? "page" : undefined}
                className={[
                  "inline-flex items-center justify-center w-10 h-10 rounded-lg text-sm font-medium transition-colors",
                  p === page
                    ? "bg-rose-500 text-white"
                    : "bg-white border border-neutral-200 text-charcoal-600 hover:border-rose-200",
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
