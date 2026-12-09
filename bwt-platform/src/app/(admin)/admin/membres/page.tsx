import type { Metadata } from "next";
import Link from "next/link";
import { getAdminMembers } from "@/lib/queries/admin";
import { Badge } from "@/components/ui/Badge";
import { formatDateShort } from "@/lib/utils/date";

export const metadata: Metadata = {
  title: "Membres — Admin",
  robots: { index: false },
};

type SearchParams = Promise<{ search?: string; status?: string; page?: string }>;

const ROLE_LABELS: Record<string, { label: string; className: string }> = {
  member:      { label: "Membre",      className: "bg-neutral-100 text-charcoal-600" },
  moderator:   { label: "Modératrice", className: "bg-[#E0F2FE] text-[#0369A1]" },
  super_admin: { label: "Super-admin", className: "bg-rose-50 text-rose-700" },
};

export default async function AdminMembresPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const search = params.search?.trim() || undefined;
  const status = (params.status as "active" | "inactive") || undefined;
  const page   = params.page ? Math.max(1, parseInt(params.page, 10)) : 1;

  const { members, total } = await getAdminMembers({ search, status, page, limit: 20 });
  const totalPages = Math.ceil(total / 20);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-charcoal-900">Membres</h1>
          <p className="text-sm text-charcoal-400 mt-1">
            <span className="font-semibold text-charcoal-700">{total}</span> compte{total !== 1 ? "s" : ""}
          </p>
        </div>
      </div>

      {/* Filtres */}
      <div className="flex flex-wrap gap-3 items-center">
        <div className="flex gap-1 p-1 bg-neutral-100 rounded-xl">
          {[
            { value: "",         label: "Toutes" },
            { value: "active",   label: "Actives" },
            { value: "inactive", label: "Inactives" },
          ].map((opt) => {
            const isActive = (status ?? "") === opt.value;
            const href = `/admin/membres${opt.value ? `?status=${opt.value}` : ""}${search ? `${opt.value ? "&" : "?"}search=${search}` : ""}`;
            return (
              <Link
                key={opt.value}
                href={href}
                className={[
                  "inline-flex items-center h-8 px-4 rounded-lg text-xs font-medium transition-all",
                  isActive ? "bg-white text-charcoal-900 shadow-1" : "text-charcoal-400 hover:text-charcoal-800",
                ].join(" ")}
              >
                {opt.label}
              </Link>
            );
          })}
        </div>

        <form method="GET" action="/admin/membres" className="flex gap-2">
          {status && <input type="hidden" name="status" value={status} />}
          <input
            type="search"
            name="search"
            defaultValue={search}
            placeholder="Rechercher un nom…"
            className="h-9 px-3 rounded-lg border border-neutral-200 bg-white text-sm text-charcoal-800 placeholder:text-charcoal-200 focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500 transition-colors"
          />
          <button type="submit" className="h-9 px-4 rounded-lg bg-rose-500 text-white text-sm font-medium hover:bg-rose-600 transition-colors">
            OK
          </button>
        </form>
      </div>

      {/* Tableau */}
      <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden">
        {members.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-charcoal-400 text-sm">Aucune membre trouvée.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-neutral-200 bg-neutral-50">
                  <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-charcoal-400">Membre</th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-charcoal-400 hidden md:table-cell">Rôle</th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-charcoal-400 hidden lg:table-cell">Inscrite le</th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-charcoal-400">Statut</th>
                  <th className="px-5 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-charcoal-400">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {members.map((m) => {
                  const roleMeta = ROLE_LABELS[m.role ?? "member"] ?? ROLE_LABELS["member"]!;
                  return (
                    <tr key={m.id} className="hover:bg-neutral-50 transition-colors">
                      <td className="px-5 py-4">
                        <p className="font-medium text-charcoal-900">{m.first_name} {m.last_name}</p>
                        <p className="text-xs text-charcoal-400">{m.country}</p>
                      </td>
                      <td className="px-5 py-4 hidden md:table-cell">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${roleMeta.className}`}>
                          {roleMeta.label}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-xs text-charcoal-400 hidden lg:table-cell">
                        {m.created_at ? formatDateShort(m.created_at) : "—"}
                      </td>
                      <td className="px-5 py-4">
                        <Badge variant={m.is_active ? "success" : "error"} dot>
                          {m.is_active ? "Active" : "Inactive"}
                        </Badge>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <Link
                          href={`/admin/membres/${m.id}`}
                          className="inline-flex items-center h-8 px-3 rounded-md bg-rose-50 text-rose-700 text-xs font-medium hover:bg-rose-100 transition-colors"
                        >
                          Gérer
                        </Link>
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
            if (status) qp.set("status", status);
            if (search) qp.set("search", search);
            if (p > 1)  qp.set("page", String(p));
            return (
              <Link
                key={p}
                href={`/admin/membres${qp.toString() ? `?${qp.toString()}` : ""}`}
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
