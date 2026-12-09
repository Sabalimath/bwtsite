"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { logout } from "@/lib/actions/auth";

type NavItem = {
  label: string;
  href: string;
  icon: string;
  superAdminOnly?: boolean;
  badge?: number;
};

const PRIMARY_NAV: NavItem[] = [
  { label: "Tableau de bord", href: "/admin",             icon: "⊞" },
  { label: "Candidatures",    href: "/admin/candidatures",icon: "📋" },
  { label: "Membres",         href: "/admin/membres",      icon: "⟡" },
];

const CONTENT_NAV: NavItem[] = [
  { label: "Opportunités",    href: "/admin/opportunites", icon: "◈" },
  { label: "Événements",      href: "/admin/evenements",   icon: "📅" },
  { label: "Actualités",      href: "/admin/actualites",   icon: "📰" },
  { label: "Partenaires",     href: "/admin/partenaires",  icon: "🤝", superAdminOnly: true },
];

const ADMIN_NAV: NavItem[] = [
  { label: "Rôles",           href: "/admin/roles",        icon: "🔑", superAdminOnly: true },
  { label: "Paramètres",      href: "/admin/parametres",   icon: "⚙",  superAdminOnly: true },
];

function isActive(pathname: string, href: string): boolean {
  if (href === "/admin") return pathname === "/admin";
  return pathname === href || pathname.startsWith(href + "/");
}

type AdminSidebarProps = {
  pendingCandidatures?: number;
};

export function AdminSidebar({ pendingCandidatures = 0 }: AdminSidebarProps) {
  const pathname = usePathname();
  const { isSuperAdmin, firstName, isLoading } = useCurrentUser();

  const renderItem = (item: NavItem) => {
    if (item.superAdminOnly && !isSuperAdmin) return null;

    const active = isActive(pathname, item.href);
    const isCandidatures = item.href === "/admin/candidatures";

    return (
      <Link
        key={item.href}
        href={item.href}
        className={[
          "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
          active
            ? "bg-rose-50 text-rose-700"
            : "text-charcoal-600 hover:bg-neutral-100 hover:text-charcoal-900",
        ].join(" ")}
        aria-current={active ? "page" : undefined}
      >
        <span className="text-base w-5 text-center flex-shrink-0" aria-hidden="true">
          {item.icon}
        </span>
        <span className="flex-1">{item.label}</span>
        {isCandidatures && pendingCandidatures > 0 && (
          <span
            className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-[11px] font-bold bg-rose-500 text-white"
            aria-label={`${pendingCandidatures} candidatures en attente`}
          >
            {pendingCandidatures > 99 ? "99+" : pendingCandidatures}
          </span>
        )}
      </Link>
    );
  };

  return (
    <aside className="flex flex-col h-full bg-charcoal-800 w-60 overflow-y-auto">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-white/[0.08] flex-shrink-0">
        <Link
          href="/admin"
          className="font-display text-xl font-extrabold text-white tracking-tight"
          aria-label="Administration BWT"
        >
          BWT<span className="text-rose-400">.</span>
          <span className="text-white/40 text-xs font-medium ml-2">Admin</span>
        </Link>
        {!isLoading && firstName && (
          <p className="text-xs text-white/35 mt-1 truncate">{firstName}</p>
        )}
      </div>

      {/* Nav principale */}
      <nav className="flex-1 px-3 py-4 flex flex-col gap-5 overflow-y-auto" aria-label="Navigation administration">
        {/* Accueil + candidatures + membres */}
        <div className="flex flex-col gap-0.5">
          {PRIMARY_NAV.map(renderItem)}
        </div>

        {/* Séparateur */}
        <div>
          <p className="px-3 text-[10px] font-semibold uppercase tracking-widest text-white/25 mb-2">
            Contenu
          </p>
          <div className="flex flex-col gap-0.5">
            {CONTENT_NAV.map(renderItem)}
          </div>
        </div>

        {/* Admin */}
        <div>
          <p className="px-3 text-[10px] font-semibold uppercase tracking-widest text-white/25 mb-2">
            Système
          </p>
          <div className="flex flex-col gap-0.5">
            {ADMIN_NAV.map(renderItem)}
          </div>
        </div>
      </nav>

      {/* Bas de sidebar */}
      <div className="px-3 py-4 border-t border-white/[0.08] flex flex-col gap-0.5 flex-shrink-0">
        <Link
          href="/"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-white/40 hover:text-white hover:bg-white/8 transition-colors"
        >
          <span className="text-base w-5 text-center" aria-hidden="true">←</span>
          Retour au site
        </Link>
        <form action={logout}>
          <button
            type="submit"
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-white/40 hover:text-white hover:bg-white/8 transition-colors"
          >
            <span className="text-base w-5 text-center" aria-hidden="true">↩</span>
            Déconnexion
          </button>
        </form>
      </div>
    </aside>
  );
}
