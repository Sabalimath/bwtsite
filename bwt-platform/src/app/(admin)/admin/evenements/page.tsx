import type { Metadata } from "next";
import Link from "next/link";
import { getEvents } from "@/lib/queries/events";
import { formatDateShort } from "@/lib/utils/date";

export const metadata: Metadata = {
  title: "Événements — Admin",
  robots: { index: false },
};

type SearchParams = Promise<{ status?: string; page?: string }>;

const EVENT_TYPE_BADGE: Record<string, string> = {
  en_ligne:   "bg-[#E0F2FE] text-[#0369A1]",
  presentiel: "bg-[#ECFDF5] text-[#065F46]",
  hybride:    "bg-[#EDE9FE] text-[#5B21B6]",
};
const EVENT_TYPE_LABEL: Record<string, string> = {
  en_ligne: "En ligne", presentiel: "Présentiel", hybride: "Hybride",
};
const STATUS_LABEL: Record<string, string> = {
  upcoming: "À venir", ongoing: "En cours", past: "Passé", cancelled: "Annulé",
};

export default async function AdminEvenementsPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const status = (params.status as "upcoming" | "past") || "upcoming";
  const page   = params.page ? Math.max(1, parseInt(params.page, 10)) : 1;

  const { events, total } = await getEvents({ status, isAuthenticated: true, page, limit: 20 });
  const totalPages = Math.ceil(total / 20);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-charcoal-900">Événements</h1>
          <p className="text-sm text-charcoal-400 mt-1">
            <span className="font-semibold text-charcoal-700">{total}</span> événement{total !== 1 ? "s" : ""}
          </p>
        </div>
        <Link
          href="/admin/evenements/nouveau"
          className="inline-flex items-center h-10 px-4 rounded-lg bg-rose-500 text-white text-sm font-medium hover:bg-rose-600 transition-colors flex-shrink-0"
        >
          + Créer un événement
        </Link>
      </div>

      {/* Onglets */}
      <div className="flex gap-1 p-1 bg-neutral-100 rounded-xl w-fit">
        {[{ value: "upcoming", label: "À venir" }, { value: "past", label: "Passés" }].map((tab) => (
          <Link
            key={tab.value}
            href={`/admin/evenements?status=${tab.value}`}
            className={[
              "inline-flex items-center h-9 px-5 rounded-lg text-sm font-medium transition-all",
              status === tab.value ? "bg-white text-charcoal-900 shadow-1" : "text-charcoal-400 hover:text-charcoal-800",
            ].join(" ")}
          >
            {tab.label}
          </Link>
        ))}
      </div>

      {/* Tableau */}
      <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden">
        {events.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-charcoal-400 text-sm">Aucun événement.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-neutral-200 bg-neutral-50">
                  <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-charcoal-400">Titre</th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-charcoal-400 hidden sm:table-cell">Date</th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-charcoal-400 hidden md:table-cell">Format</th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-charcoal-400 hidden lg:table-cell">Statut</th>
                  <th className="px-5 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-charcoal-400">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {events.map((ev) => (
                  <tr key={ev.id} className="hover:bg-neutral-50 transition-colors">
                    <td className="px-5 py-4">
                      <p className="font-medium text-charcoal-900 truncate max-w-[200px]">{ev.title}</p>
                      {ev.is_members_only && (
                        <span className="text-xs text-rose-600 font-medium">Membres uniquement</span>
                      )}
                    </td>
                    <td className="px-5 py-4 text-xs text-charcoal-600 hidden sm:table-cell">
                      {formatDateShort(ev.starts_at)}
                    </td>
                    <td className="px-5 py-4 hidden md:table-cell">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${EVENT_TYPE_BADGE[ev.type] ?? ""}`}>
                        {EVENT_TYPE_LABEL[ev.type] ?? ev.type}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-xs text-charcoal-600 hidden lg:table-cell">
                      {STATUS_LABEL[ev.status] ?? ev.status}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <Link
                        href={`/admin/evenements/${ev.id}/modifier`}
                        className="inline-flex items-center h-8 px-3 rounded-md bg-neutral-100 text-charcoal-700 text-xs font-medium hover:bg-neutral-200 transition-colors"
                      >
                        Modifier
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
              href={`/admin/evenements?status=${status}&page=${p}`}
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
