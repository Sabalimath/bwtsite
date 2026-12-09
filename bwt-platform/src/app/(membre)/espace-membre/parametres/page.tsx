import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Paramètres",
  robots: { index: false },
};

const SETTINGS_SECTIONS = [
  {
    href: "/espace-membre/parametres/compte",
    icon: "🔑",
    title: "Informations de connexion",
    description: "Modifier votre adresse email et votre mot de passe.",
  },
  {
    href: "/espace-membre/parametres/notifications",
    icon: "🔔",
    title: "Notifications",
    description: "Gérer les emails que vous recevez de BWT.",
  },
  {
    href: "/espace-membre/parametres/confidentialite",
    icon: "🔒",
    title: "Confidentialité",
    description: "Contrôler la visibilité de votre profil et de vos données.",
  },
  {
    href: "/espace-membre/parametres/donnees",
    icon: "📦",
    title: "Mes données",
    description: "Télécharger ou demander la suppression de vos données.",
  },
];

export default function ParametresPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-charcoal-900">
          Paramètres
        </h1>
        <p className="text-sm text-charcoal-400 mt-1">
          Gérez votre compte et vos préférences.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {SETTINGS_SECTIONS.map((section) => (
          <Link
            key={section.href}
            href={section.href}
            className="bg-white border border-neutral-200 rounded-xl p-6 hover:border-rose-200 hover:shadow-2 transition-all group"
          >
            <div className="flex items-start gap-4">
              <span className="text-2xl flex-shrink-0" aria-hidden="true">{section.icon}</span>
              <div>
                <p className="font-display text-sm font-bold text-charcoal-900 group-hover:text-rose-700 transition-colors mb-1">
                  {section.title}
                </p>
                <p className="text-xs text-charcoal-400 leading-relaxed">
                  {section.description}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
