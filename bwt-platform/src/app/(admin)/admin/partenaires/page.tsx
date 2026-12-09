import type { Metadata } from "next";
import Link from "next/link";
import { getActivePartners } from "@/lib/queries/partners";
import { createClient } from "@/lib/supabase/server";
import type { Database } from "@/types/database";

export const metadata: Metadata = {
  title: "Partenaires — Admin",
  robots: { index: false },
};

type PartnerRow = Database["public"]["Tables"]["partners"]["Row"];

const PARTNER_TYPE_LABELS: Record<string, string> = {
  institutionnel: "Institutionnel",
  sponsor:        "Sponsor",
  technique:      "Technique",
  media:          "Média",
};

export default async function AdminPartenairesPage() {
  const supabase = await createClient();
  const { data: partners } = await supabase
    .from("partners")
    .select("*")
    .order("sort_order", { ascending: true }) as { data: PartnerRow[] | null; error: unknown };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-charcoal-900">Partenaires</h1>
          <p className="text-sm text-charcoal-400 mt-1">
            <span className="font-semibold text-charcoal-700">{partners?.length ?? 0}</span> partenaire{(partners?.length ?? 0) !== 1 ? "s" : ""}
          </p>
        </div>
        <Link
          href="/admin/partenaires/nouveau"
          className="inline-flex items-center h-10 px-4 rounded-lg bg-rose-500 text-white text-sm font-medium hover:bg-rose-600 transition-colors flex-shrink-0"
        >
          + Ajouter un partenaire
        </Link>
      </div>

      <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden">
        {!partners || partners.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-charcoal-400 text-sm">Aucun partenaire configuré.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-neutral-200 bg-neutral-50">
                  <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-charcoal-400">Nom</th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-charcoal-400 hidden md:table-cell">Type</th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-charcoal-400 hidden lg:table-cell">Ordre</th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-charcoal-400">Statut</th>
                  <th className="px-5 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-charcoal-400">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {partners.map((p) => (
                  <tr key={p.id} className="hover:bg-neutral-50 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        {p.logo_url && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={p.logo_url} alt={p.name} className="h-8 w-auto object-contain flex-shrink-0" />
                        )}
                        <p className="font-medium text-charcoal-900">{p.name}</p>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-xs text-charcoal-600 hidden md:table-cell">
                      {PARTNER_TYPE_LABELS[p.type] ?? p.type}
                    </td>
                    <td className="px-5 py-4 text-xs text-charcoal-400 hidden lg:table-cell">{p.sort_order}</td>
                    <td className="px-5 py-4">
                      <span className={`text-xs font-medium ${p.is_active ? "text-success-700" : "text-charcoal-400"}`}>
                        {p.is_active ? "Actif" : "Inactif"}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <Link
                        href={`/admin/partenaires/${p.id}/modifier`}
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
    </div>
  );
}
