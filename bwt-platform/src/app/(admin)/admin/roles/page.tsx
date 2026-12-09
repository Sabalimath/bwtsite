import type { Metadata } from "next";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Avatar } from "@/components/ui/Avatar";
import { formatDateShort } from "@/lib/utils/date";
import type { Database } from "@/types/database";

export const metadata: Metadata = {
  title: "Rôles — Admin",
  robots: { index: false },
};

type ProfileRow = Database["public"]["Tables"]["profiles"]["Row"];

export default async function AdminRolesPage() {
  const supabase = await createClient();

  const { data: admins } = await supabase
    .from("profiles")
    .select("id, first_name, last_name, avatar_url, role, is_active, created_at")
    .in("role", ["moderator", "super_admin"])
    .order("role", { ascending: false })
    .order("first_name") as { data: Partial<ProfileRow>[] | null; error: unknown };

  const ROLE_CONFIG: Record<string, { label: string; className: string; description: string }> = {
    super_admin: {
      label:       "Super-administratrice",
      className:   "bg-rose-50 text-rose-700",
      description: "Accès total à toutes les fonctionnalités, y compris la gestion des rôles et la suppression.",
    },
    moderator: {
      label:       "Modératrice",
      className:   "bg-[#E0F2FE] text-[#0369A1]",
      description: "Accès à la gestion des candidatures, membres, contenu et opportunités. Pas de gestion des rôles.",
    },
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-charcoal-900">Rôles et accès</h1>
        <p className="text-sm text-charcoal-400 mt-1">
          Gérez les rôles des administratrices. Cette page est réservée aux super-administratrices.
        </p>
      </div>

      {/* Explication des rôles */}
      <div className="grid sm:grid-cols-2 gap-4">
        {Object.entries(ROLE_CONFIG).map(([role, config]) => (
          <div key={role} className="bg-white border border-neutral-200 rounded-xl p-5">
            <div className="flex items-center gap-2 mb-2">
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.className}`}>
                {config.label}
              </span>
            </div>
            <p className="text-xs text-charcoal-400 leading-relaxed">{config.description}</p>
          </div>
        ))}
      </div>

      {/* Liste des administratrices */}
      <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-neutral-200">
          <h2 className="font-display text-sm font-bold text-charcoal-900">
            Administratrices actives ({admins?.length ?? 0})
          </h2>
        </div>

        {!admins || admins.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-charcoal-400 text-sm">Aucune administratrice.</p>
          </div>
        ) : (
          <ul className="divide-y divide-neutral-100">
            {admins.map((admin) => {
              const roleConf = ROLE_CONFIG[admin.role ?? "moderator"];
              return (
                <li key={admin.id} className="flex items-center justify-between gap-4 px-5 py-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <Avatar
                      src={admin.avatar_url}
                      firstName={admin.first_name ?? "A"}
                      lastName={admin.last_name}
                      size="sm"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-charcoal-900 truncate">
                        {admin.first_name} {admin.last_name}
                      </p>
                      <p className="text-xs text-charcoal-400">
                        Depuis {admin.created_at ? formatDateShort(admin.created_at) : "—"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${roleConf?.className ?? ""}`}>
                      {roleConf?.label ?? admin.role}
                    </span>
                    <Link
                      href={`/admin/membres/${admin.id}`}
                      className="text-xs font-medium text-rose-600 hover:text-rose-700 transition-colors"
                    >
                      Modifier →
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <div className="bg-warning-50 border border-warning-500/30 rounded-xl p-5">
        <p className="text-sm text-warning-700 font-medium mb-1">Modifier les rôles</p>
        <p className="text-xs text-warning-700/80 leading-relaxed">
          Pour attribuer ou retirer un rôle d'administratrice, rendez-vous sur la fiche de la membre concernée
          depuis la page <Link href="/admin/membres" className="underline">Membres</Link>.
          Il doit toujours y avoir au moins une super-administratrice active.
        </p>
      </div>
    </div>
  );
}
