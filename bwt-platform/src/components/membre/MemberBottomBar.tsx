"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { logout } from "@/lib/actions/auth";

type BottomItem = {
  label: string;
  href: string;
  icon: string;
};

const MAIN_ITEMS: BottomItem[] = [
  { label: "Accueil",       href: "/espace-membre/tableau-de-bord", icon: "⊞" },
  { label: "Membres",       href: "/espace-membre/membres",         icon: "⟡" },
  { label: "Opportunités",  href: "/espace-membre/opportunites",    icon: "◈" },
  { label: "Profil",        href: "/espace-membre/profil",          icon: "◎" },
];

const MORE_ITEMS: BottomItem[] = [
  { label: "Événements",   href: "/espace-membre/evenements",        icon: "📅" },
  { label: "Paramètres",   href: "/espace-membre/parametres",        icon: "⚙" },
];

function isActive(pathname: string, href: string): boolean {
  if (href === "/espace-membre/tableau-de-bord") return pathname === href;
  return pathname === href || pathname.startsWith(href + "/");
}

export function MemberBottomBar({ profileIncomplete }: { profileIncomplete?: boolean }) {
  const pathname = usePathname();
  const [showMore, setShowMore] = useState(false);

  return (
    <>
      {/* Overlay "Plus" */}
      {showMore && (
        <>
          <div
            className="fixed inset-0 z-40 bg-charcoal-900/40"
            onClick={() => setShowMore(false)}
            aria-hidden="true"
          />
          <div className="fixed bottom-16 left-0 right-0 z-50 bg-white border-t border-neutral-200 shadow-3 px-4 py-3">
            <div className="grid grid-cols-2 gap-2 max-w-sm mx-auto">
              {MORE_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setShowMore(false)}
                  className={[
                    "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors",
                    isActive(pathname, item.href)
                      ? "bg-rose-50 text-rose-700"
                      : "text-charcoal-700 hover:bg-neutral-100",
                  ].join(" ")}
                >
                  <span className="text-lg" aria-hidden="true">{item.icon}</span>
                  {item.label}
                </Link>
              ))}
              <form action={logout} className="col-span-2">
                <button
                  type="submit"
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-charcoal-400 hover:bg-neutral-100 transition-colors"
                >
                  <span className="text-lg" aria-hidden="true">↩</span>
                  Déconnexion
                </button>
              </form>
            </div>
          </div>
        </>
      )}

      {/* Bottom bar */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-neutral-200 flex items-center lg:hidden"
        aria-label="Navigation mobile membre"
      >
        {MAIN_ITEMS.map((item) => {
          const active = isActive(pathname, item.href);
          const isProfile = item.href === "/espace-membre/profil";
          return (
            <Link
              key={item.href}
              href={item.href}
              className={[
                "flex-1 flex flex-col items-center justify-center gap-0.5 py-2 text-[10px] font-medium transition-colors relative",
                active ? "text-rose-600" : "text-charcoal-400",
              ].join(" ")}
              aria-label={item.label}
              aria-current={active ? "page" : undefined}
            >
              <span className="text-xl leading-none" aria-hidden="true">{item.icon}</span>
              <span>{item.label}</span>
              {isProfile && profileIncomplete && (
                <span
                  className="absolute top-1.5 right-[calc(50%-8px)] w-2 h-2 bg-warning-500 rounded-full"
                  aria-hidden="true"
                />
              )}
            </Link>
          );
        })}

        {/* Bouton "Plus" */}
        <button
          onClick={() => setShowMore((v) => !v)}
          className={[
            "flex-1 flex flex-col items-center justify-center gap-0.5 py-2 text-[10px] font-medium transition-colors",
            showMore ? "text-rose-600" : "text-charcoal-400",
          ].join(" ")}
          aria-label="Plus d'options"
          aria-expanded={showMore}
        >
          <span className="text-xl leading-none" aria-hidden="true">···</span>
          <span>Plus</span>
        </button>
      </nav>
    </>
  );
}
