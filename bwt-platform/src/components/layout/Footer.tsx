import Link from "next/link";

const FOOTER_LINKS = {
  communaute: [
    { label: "À propos de BWT",  href: "/a-propos" },
    { label: "Notre équipe",     href: "/a-propos#equipe" },
    { label: "Nos membres",      href: "/membres" },
    { label: "Nos partenaires",  href: "/partenaires" },
    { label: "Rejoindre BWT",    href: "/rejoindre" },
  ],
  ressources: [
    { label: "Opportunités", href: "/opportunites" },
    { label: "Événements",   href: "/evenements" },
    { label: "Actualités",   href: "/actualites" },
    { label: "Contact",      href: "/contact" },
  ],
  compte: [
    { label: "Connexion",           href: "/connexion" },
    { label: "Mon profil",          href: "/espace-membre/profil" },
    { label: "Mes opportunités",    href: "/espace-membre/opportunites/sauvegardees" },
    { label: "Paramètres",          href: "/espace-membre/parametres" },
  ],
} as const;

const SOCIAL_LINKS = [
  { label: "LinkedIn", href: "#", icon: "in" },
  { label: "Twitter",  href: "#", icon: "𝕏" },
  { label: "Instagram",href: "#", icon: "◎" },
] as const;

const LEGAL_LINKS = [
  { label: "Mentions légales",      href: "/mentions-legales" },
  { label: "Confidentialité",       href: "/politique-de-confidentialite" },
  { label: "CGU",                   href: "/conditions-utilisation" },
] as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-charcoal-800 pt-16 pb-8 border-t border-white/[0.08]">
      <div className="max-w-[1280px] mx-auto px-6">

        {/* Grille principale */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Colonne marque */}
          <div>
            <div className="font-display text-xl font-extrabold text-white mb-4 tracking-tight">
              BWT<span className="text-rose-400">.</span>
            </div>
            <p className="text-sm text-white/45 leading-relaxed max-w-[280px] mb-6">
              Beninese Women In Tech — Visibilité, réseau et opportunités pour
              les femmes béninoises dans la technologie.
            </p>
            <div className="flex gap-3">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-md bg-white/8 flex items-center justify-center text-sm text-white/50 hover:bg-rose-500 hover:text-white transition-colors"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Colonne Communauté */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-white/30 mb-5">
              Communauté
            </p>
            <ul className="flex flex-col gap-3">
              {FOOTER_LINKS.communaute.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/55 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Colonne Ressources */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-white/30 mb-5">
              Ressources
            </p>
            <ul className="flex flex-col gap-3">
              {FOOTER_LINKS.ressources.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/55 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Colonne Mon compte */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-white/30 mb-5">
              Mon compte
            </p>
            <ul className="flex flex-col gap-3">
              {FOOTER_LINKS.compte.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/55 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bas de footer */}
        <div className="border-t border-white/[0.08] pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-xs text-white/30 text-center">
            © {year} Beninese Women In Tech. Tous droits réservés.
          </span>
          <div className="flex flex-wrap justify-center gap-5">
            {LEGAL_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs text-white/30 hover:text-white/60 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
}
