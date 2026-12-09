"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { logout } from "@/lib/actions/auth";
import { Avatar } from "@/components/ui/Avatar";

const NAV_LINKS = [
  { label: "Opportunités", href: "/opportunites" },
  { label: "Événements",   href: "/evenements" },
  { label: "Actualités",   href: "/actualites" },
] as const;

const COMMUNITY_LINKS = [
  { label: "À propos de BWT", href: "/a-propos" },
  { label: "Notre équipe",    href: "/a-propos#equipe" },
  { label: "Nos membres",     href: "/membres" },
  { label: "Nos partenaires", href: "/partenaires" },
] as const;

export function Header() {
  const pathname            = usePathname();
  const { isAuthenticated, firstName, lastName, avatarUrl } = useCurrentUser();
  const [isScrolled,     setIsScrolled]     = useState(false);
  const [isMobileOpen,   setIsMobileOpen]   = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Fermer le menu mobile sur changement de route
  useEffect(() => { setIsMobileOpen(false); }, [pathname]);

  // Verrouiller le scroll quand le menu mobile est ouvert
  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isMobileOpen]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <header
        className={[
          "fixed top-0 left-0 right-0 z-50 h-16",
          "bg-white/92 backdrop-blur-md",
          "transition-shadow duration-200",
          isScrolled ? "shadow-1 border-b border-neutral-200" : "border-b border-transparent",
        ].join(" ")}
      >
        <div className="max-w-[1280px] mx-auto px-6 h-full flex items-center justify-between">

          {/* Logo */}
          <Link
            href="/"
            className="font-display text-[22px] font-extrabold text-charcoal-900 tracking-tight flex items-center"
            aria-label="BWT — Retour à l'accueil"
          >
            BWT<span className="text-rose-500">.</span>
          </Link>

          {/* Nav desktop */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Navigation principale">

            {/* Dropdown Communauté */}
            <div className="relative">
              <button
                onClick={() => { setIsDropdownOpen((v) => !v); setIsUserMenuOpen(false); }}
                className={[
                  "flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                  isDropdownOpen
                    ? "bg-neutral-100 text-charcoal-900"
                    : "text-charcoal-600 hover:text-charcoal-900 hover:bg-neutral-100",
                ].join(" ")}
                aria-expanded={isDropdownOpen}
                aria-haspopup="true"
              >
                Communauté
                <span
                  className={`text-[10px] transition-transform duration-200 ${isDropdownOpen ? "rotate-180" : ""}`}
                  aria-hidden="true"
                >
                  ▾
                </span>
              </button>

              {isDropdownOpen && (
                <>
                  {/* Overlay pour fermer */}
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setIsDropdownOpen(false)}
                    aria-hidden="true"
                  />
                  <div className="absolute top-full left-0 mt-2 z-20 w-52 bg-white border border-neutral-200 rounded-xl shadow-2 py-2">
                    {COMMUNITY_LINKS.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setIsDropdownOpen(false)}
                        className="block px-4 py-2.5 text-sm text-charcoal-700 hover:bg-neutral-50 hover:text-charcoal-900 transition-colors"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Liens directs */}
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={[
                  "px-3 py-2 rounded-md text-sm font-medium transition-colors",
                  isActive(link.href)
                    ? "text-rose-600 bg-rose-50"
                    : "text-charcoal-600 hover:text-charcoal-900 hover:bg-neutral-100",
                ].join(" ")}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Actions desktop */}
          <div className="hidden lg:flex items-center gap-3">
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => { setIsUserMenuOpen((v) => !v); setIsDropdownOpen(false); }}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-neutral-100 transition-colors"
                  aria-expanded={isUserMenuOpen}
                  aria-haspopup="true"
                >
                  <Avatar
                    firstName={firstName ?? "M"}
                    lastName={lastName}
                    src={avatarUrl}
                    size="sm"
                  />
                  <span className="text-sm font-medium text-charcoal-800">
                    {firstName}
                  </span>
                  <span className="text-[10px] text-charcoal-400" aria-hidden="true">▾</span>
                </button>

                {isUserMenuOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-10"
                      onClick={() => setIsUserMenuOpen(false)}
                      aria-hidden="true"
                    />
                    <div className="absolute top-full right-0 mt-2 z-20 w-48 bg-white border border-neutral-200 rounded-xl shadow-2 py-2">
                      <Link
                        href="/espace-membre/tableau-de-bord"
                        onClick={() => setIsUserMenuOpen(false)}
                        className="block px-4 py-2.5 text-sm text-charcoal-700 hover:bg-neutral-50"
                      >
                        Tableau de bord
                      </Link>
                      <Link
                        href="/espace-membre/profil"
                        onClick={() => setIsUserMenuOpen(false)}
                        className="block px-4 py-2.5 text-sm text-charcoal-700 hover:bg-neutral-50"
                      >
                        Mon profil
                      </Link>
                      <div className="my-1 h-px bg-neutral-200 mx-2" />
                      <form action={logout}>
                        <button
                          type="submit"
                          className="w-full text-left px-4 py-2.5 text-sm text-charcoal-400 hover:text-charcoal-800 hover:bg-neutral-50 transition-colors"
                        >
                          Déconnexion
                        </button>
                      </form>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <>
                <Link
                  href="/connexion"
                  className="px-4 py-2 rounded-md text-sm font-medium text-charcoal-700 border border-transparent hover:bg-neutral-100 transition-colors"
                >
                  Connexion
                </Link>
                <Link
                  href="/rejoindre"
                  className="px-4 py-2 rounded-md text-sm font-medium text-white bg-rose-500 hover:bg-rose-600 transition-colors"
                >
                  Rejoindre BWT
                </Link>
              </>
            )}
          </div>

          {/* Toggle mobile */}
          <button
            onClick={() => setIsMobileOpen((v) => !v)}
            className="lg:hidden flex items-center justify-center w-10 h-10 rounded-md text-charcoal-800 hover:bg-neutral-100 transition-colors"
            aria-label={isMobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={isMobileOpen}
            aria-controls="mobile-nav"
          >
            <span className="text-xl" aria-hidden="true">
              {isMobileOpen ? "✕" : "☰"}
            </span>
          </button>
        </div>
      </header>

      {/* Nav mobile */}
      <div
        id="mobile-nav"
        className={[
          "fixed inset-0 top-16 z-40 bg-white flex flex-col overflow-y-auto",
          "transition-transform duration-200 ease-in-out lg:hidden",
          isMobileOpen ? "translate-x-0" : "-translate-x-full",
        ].join(" ")}
        aria-hidden={!isMobileOpen}
      >
        <nav className="flex flex-col px-6 py-4 gap-1" aria-label="Navigation mobile">
          <p className="text-xs font-semibold uppercase tracking-widest text-charcoal-200 px-3 py-2">
            Communauté
          </p>
          {COMMUNITY_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block px-3 py-3 rounded-lg text-base font-medium text-charcoal-700 hover:bg-neutral-50"
            >
              {link.label}
            </Link>
          ))}

          <div className="my-2 h-px bg-neutral-200" />

          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={[
                "block px-3 py-3 rounded-lg text-base font-medium transition-colors",
                isActive(link.href)
                  ? "text-rose-600 bg-rose-50"
                  : "text-charcoal-700 hover:bg-neutral-50",
              ].join(" ")}
            >
              {link.label}
            </Link>
          ))}

          <div className="my-2 h-px bg-neutral-200" />

          <div className="flex flex-col gap-3 pt-2">
            {isAuthenticated ? (
              <>
                <Link
                  href="/espace-membre/tableau-de-bord"
                  className="flex items-center justify-center h-11 w-full rounded-lg border border-neutral-200 text-sm font-medium text-charcoal-800"
                >
                  Mon espace
                </Link>
                <form action={logout}>
                  <button
                    type="submit"
                    className="w-full h-11 rounded-lg text-sm font-medium text-charcoal-400 hover:text-charcoal-800 transition-colors"
                  >
                    Déconnexion
                  </button>
                </form>
              </>
            ) : (
              <>
                <Link
                  href="/connexion"
                  className="flex items-center justify-center h-11 w-full rounded-lg border border-neutral-300 text-sm font-medium text-charcoal-800"
                >
                  Connexion
                </Link>
                <Link
                  href="/rejoindre"
                  className="flex items-center justify-center h-11 w-full rounded-lg bg-rose-500 text-sm font-medium text-white hover:bg-rose-600 transition-colors"
                >
                  Rejoindre BWT
                </Link>
              </>
            )}
          </div>
        </nav>
      </div>
    </>
  );
}
