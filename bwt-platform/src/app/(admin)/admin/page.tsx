import type { Metadata } from "next";
import Link from "next/link";
import { getAdminDashboardStats } from "@/lib/queries/admin";
import { getOpportunities } from "@/lib/queries/opportunities";
import { getEvents } from "@/lib/queries/events";
import { getArticles } from "@/lib/queries/articles";

export const metadata: Metadata = {
  title: "Administration BWT",
  robots: { index: false, follow: false },
};

type StatCardProps = {
  label: string;
  value: number | string;
  href?: string;
  variant?: "default" | "warning" | "rose";
  badge?: string;
};

function StatCard({ label, value, href, variant = "default", badge }: StatCardProps) {
  const variantClasses = {
    default: "bg-white border-neutral-200",
    warning: "bg-warning-50 border-warning-500/30",
    rose:    "bg-rose-50 border-rose-200",
  };

  const valueClasses = {
    default: "text-charcoal-900",
    warning: "text-warning-700",
    rose:    "text-rose-700",
  };

  const inner = (
    <div className={`border rounded-xl p-5 ${variantClasses[variant]} ${href ? "hover:shadow-2 hover:border-rose-200 transition-all group" : ""}`}>
      <p className="text-xs font-semibold uppercase tracking-widest text-charcoal-400 mb-3">
        {label}
      </p>
      <div className="flex items-end justify-between gap-2">
        <p className={`font-display text-3xl font-extrabold ${valueClasses[variant]}`}>
          {value}
        </p>
        {badge && (
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
            variant === "warning" ? "bg-warning-500/20 text-warning-700" :
            variant === "rose"    ? "bg-rose-100 text-rose-700" :
            "bg-neutral-100 text-charcoal-500"
          }`}>
            {badge}
          </span>
        )}
      </div>
      {href && (
        <p className={`text-xs font-medium mt-3 transition-colors ${
          variant === "rose" ? "text-rose-600 group-hover:text-rose-700" : "text-charcoal-400 group-hover:text-rose-600"
        }`}>
          Voir →
        </p>
      )}
    </div>
  );

  if (href) return <Link href={href}>{inner}</Link>;
  return inner;
}

export default async function AdminDashboardPage() {
  const stats = await getAdminDashboardStats();

  // Dernières infos
  const [{ opportunities: expiringOpps }, { events: upcomingEvts }, { articles: draftArts }] =
    await Promise.all([
      getOpportunities({ includeExpired: false, membersOnly: true, limit: 5 }),
      getEvents({ status: "upcoming", isAuthenticated: true, limit: 3 }),
      getArticles({ limit: 5 }),
    ]);

  return (
    <div className="space-y-8">
      {/* En-tête */}
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-charcoal-900">
          Tableau de bord
        </h1>
        <p className="text-sm text-charcoal-400 mt-1">
          Vue d'ensemble de la communauté BWT.
        </p>
      </div>

      {/* Alerte candidatures en attente */}
      {stats.pendingCandidatures > 0 && (
        <Link
          href="/admin/candidatures?status=pending"
          className="flex items-center justify-between gap-4 bg-rose-50 border border-rose-200 rounded-xl px-5 py-4 hover:bg-rose-100 transition-colors group"
        >
          <div className="flex items-center gap-3">
            <span
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-rose-500 text-white font-display text-lg font-bold flex-shrink-0"
              aria-hidden="true"
            >
              {stats.pendingCandidatures}
            </span>
            <div>
              <p className="text-sm font-semibold text-rose-800">
                {stats.pendingCandidatures} candidature{stats.pendingCandidatures > 1 ? "s" : ""} en attente de traitement
              </p>
              <p className="text-xs text-rose-600">Cliquez pour les traiter</p>
            </div>
          </div>
          <span className="text-rose-500 group-hover:translate-x-1 transition-transform text-lg" aria-hidden="true">→</span>
        </Link>
      )}

      {/* Stats principales */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Candidatures en attente"
          value={stats.pendingCandidatures}
          href="/admin/candidatures?status=pending"
          variant={stats.pendingCandidatures > 0 ? "rose" : "default"}
        />
        <StatCard
          label="Membres actives"
          value={stats.totalActiveMembers}
          href="/admin/membres"
        />
        <StatCard
          label="Nouvelles membres (30j)"
          value={stats.newMembersLast30Days}
          badge="+30j"
        />
        <StatCard
          label="Opportunités actives"
          value={stats.activeOpportunities}
          href="/admin/opportunites"
        />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard
          label="Expirent dans 7 jours"
          value={stats.expiringSoonOpportunities}
          variant={stats.expiringSoonOpportunities > 0 ? "warning" : "default"}
          href="/admin/opportunites"
          badge="7j"
        />
        <StatCard
          label="Événements à venir"
          value={stats.upcomingEvents}
          href="/admin/evenements"
        />
        <StatCard
          label="Articles en brouillon"
          value={stats.draftArticles}
          href="/admin/actualites"
          variant={stats.draftArticles > 0 ? "warning" : "default"}
        />
      </div>

      {/* Raccourcis d'action rapide */}
      <section aria-labelledby="actions-title">
        <h2
          id="actions-title"
          className="font-display text-lg font-bold text-charcoal-900 mb-4"
        >
          Actions rapides
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: "Traiter candidatures", href: "/admin/candidatures?status=pending", icon: "📋" },
            { label: "Publier opportunité",  href: "/admin/opportunites/nouvelle",        icon: "◈" },
            { label: "Créer un événement",   href: "/admin/evenements/nouveau",           icon: "📅" },
            { label: "Rédiger un article",   href: "/admin/actualites/nouvel-article",    icon: "📰" },
          ].map((action) => (
            <Link
              key={action.href}
              href={action.href}
              className="bg-white border border-neutral-200 rounded-xl p-4 text-center hover:border-rose-200 hover:bg-rose-50/30 transition-all group"
            >
              <span className="text-2xl block mb-2 group-hover:scale-110 transition-transform" aria-hidden="true">
                {action.icon}
              </span>
              <span className="text-xs font-medium text-charcoal-700 group-hover:text-rose-700 transition-colors">
                {action.label}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Prochains événements */}
      {upcomingEvts.length > 0 && (
        <section aria-labelledby="events-title">
          <div className="flex items-center justify-between mb-4">
            <h2 id="events-title" className="font-display text-lg font-bold text-charcoal-900">
              Événements à venir
            </h2>
            <Link href="/admin/evenements" className="text-sm font-medium text-rose-600 hover:text-rose-700 transition-colors">
              Voir tout →
            </Link>
          </div>
          <div className="bg-white border border-neutral-200 rounded-xl divide-y divide-neutral-100">
            {upcomingEvts.map((event) => (
              <div key={event.id} className="flex items-center justify-between gap-4 px-5 py-3.5">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-charcoal-900 truncate">{event.title}</p>
                  <p className="text-xs text-charcoal-400">
                    {new Date(event.starts_at).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}
                  </p>
                </div>
                <Link
                  href={`/admin/evenements/${event.id}/modifier`}
                  className="text-xs font-medium text-rose-600 hover:text-rose-700 flex-shrink-0 transition-colors"
                >
                  Modifier
                </Link>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Articles en brouillon */}
      {draftArts.filter((a) => a.type).length > 0 && (
        <section aria-labelledby="drafts-title">
          <div className="flex items-center justify-between mb-4">
            <h2 id="drafts-title" className="font-display text-lg font-bold text-charcoal-900">
              Brouillons récents
            </h2>
            <Link href="/admin/actualites" className="text-sm font-medium text-rose-600 hover:text-rose-700 transition-colors">
              Voir tout →
            </Link>
          </div>
          <div className="bg-white border border-neutral-200 rounded-xl divide-y divide-neutral-100">
            {draftArts.slice(0, 3).map((article) => (
              <div key={article.id} className="flex items-center justify-between gap-4 px-5 py-3.5">
                <p className="text-sm font-semibold text-charcoal-900 truncate flex-1 min-w-0">
                  {article.title}
                </p>
                <Link
                  href={`/admin/actualites/${article.id}/modifier`}
                  className="text-xs font-medium text-rose-600 hover:text-rose-700 flex-shrink-0 transition-colors"
                >
                  Continuer
                </Link>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
