"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { logout } from "@/lib/actions/auth";
import { Avatar } from "@/components/ui/Avatar";

type NavItem = {
  label: string;
  href: string;
  icon: string;
  children?: { label: string; href: string }[];
};

const NAV_ITEMS: NavItem[] = [
  { label: "Tableau de bord", href: "/espace-membre/tableau-de-bord", icon: "⊞" },
  {
    label: "Mon profil",
    href: "/espace-membre/profil",
    icon: "◎",
    children: [
      { label: "Aperçu public",    href: "/espace-membre/profil/apercu" },
      { label: "Confidentialité",  href: "/espace-membre/profil/confidentialite" },
    ],
  },
  { label: "Membres",          href: "/espace-membre/membres",      icon: "⟡" },
  {
    label: "Opportunités",
    href: "/espace-membre/opportunites",
    icon: "◈",
    children: [
      { label: "Sauvegardées", href: "/espace-membre/opportunites/sauvegardees" },
    ],
  },
  { label: "Événements",       href: "/espace-membre/evenements",   icon: "📅" },
];

const BOTTOM_ITEMS: NavItem[] = [
  { label: "Paramètres",       href: "/espace-membre/parametres",   icon: "⚙" },
];

/** Retourne true si le chemin actuel correspond à href ou à un de ses enfants */
function isActive(pathname: string, href: string): boolean {
  if (href === "/espace-membre/tableau-de-bord") return pathname === href;
  return pathname === href || pathname.startsWith(href + "/");
}

export function MemberSidebar({ profileIncomplete }: { profileIncomplete?: boolean }) {
  const pathname = usePathname();
  const { firstName, lastName, avatarUrl, isLoading } = useCurrentUser();

  return (
    <aside className="flex flex-col h-full bg-white border-r border-neutral-200 w-60 overflow-y-auto">
      {/* Avatar + nom */}
      <div className="px-5 py-5 border-b border-neutral-200 flex items-center gap-3 flex-shrink-0">
        {isLoading ? (
          <div className="w-10 h-10 rounded-full bg-neutral-200 animate-pulse flex-shrink-0" />
        ) : (
          <Avatar
            src={avatarUrl}
            firstName={firstName ?? "M"}
            lastName={lastName}
            size="sm"
          />
        )}
        <div className="min-w-0">
          <p className="text-sm font-semibold text-charcoal-900 truncate">
            {isLoading ? "…" : (firstName ?? "Membre")}
          </p>
          {profileIncomplete && (
            <p className="text-xs text-warning-700 font-medium">Profil incomplet</p>
          )}
        </div>
      </div>

      {/* Nav principale */}
      <nav className="flex-1 px-3 py-4 flex flex-col gap-0.5" aria-label="Navigation membre">
        {NAV_ITEMS.map((item) => {
          const active = isActive(pathname, item.href);
          const hasChildren = item.children && item.children.length > 0;

          return (
            <div key={item.href}>
              <Link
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
                {item.label === "Mon profil" && profileIncomplete && (
                  <span className="w-2 h-2 rounded-full bg-warning-500 flex-shrink-0" aria-hidden="true" />
                )}
              </Link>

              {/* Sous-items — toujours visibles si section active */}
              {hasChildren && active && (
                <div className="ml-8 mt-0.5 flex flex-col gap-0.5">
                  {item.children!.map((child) => {
                    const childActive = pathname === child.href;
                    return (
                      <Link
                        key={child.href}
                        href={child.href}
                        className={[
                          "px-3 py-2 rounded-lg text-xs font-medium transition-colors",
                          childActive
                            ? "text-rose-700 bg-rose-50"
                            : "text-charcoal-400 hover:text-charcoal-800 hover:bg-neutral-50",
                        ].join(" ")}
                        aria-current={childActive ? "page" : undefined}
                      >
                        {child.label}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Bas de sidebar */}
      <div className="px-3 py-4 border-t border-neutral-200 flex flex-col gap-0.5">
        {BOTTOM_ITEMS.map((item) => {
          const active = isActive(pathname, item.href);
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
              {item.label}
            </Link>
          );
        })}

        <form action={logout}>
          <button
            type="submit"
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-charcoal-400 hover:bg-neutral-100 hover:text-charcoal-800 transition-colors"
          >
            <span className="text-base w-5 text-center flex-shrink-0" aria-hidden="true">↩</span>
            Déconnexion
          </button>
        </form>
      </div>
    </aside>
  );
}
