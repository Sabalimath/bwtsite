import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentions légales",
  robots: { index: false },
};

export default function MentionsLegalesPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="font-display text-3xl font-bold text-charcoal-900 mb-2">
        Mentions légales
      </h1>
      <p className="text-sm text-charcoal-400 mb-10">Dernière mise à jour : décembre 2026</p>

      <div className="prose prose-sm max-w-none space-y-8 text-charcoal-700">
        <section>
          <h2 className="font-display text-xl font-bold text-charcoal-900 mb-3">
            Éditeur de la plateforme
          </h2>
          <p className="leading-relaxed">
            La plateforme BWT (beinesewomenintech.com) est éditée par l'association
            <strong> Beninese Women In Tech (BWT)</strong>, organisation à but non lucratif
            ayant son siège au Bénin.
          </p>
          <p className="leading-relaxed mt-3">
            Responsable de publication : l'équipe dirigeante de BWT.<br />
            Contact : via le{" "}
            <a href="/contact" className="text-rose-600 hover:text-rose-700 underline">
              formulaire de contact
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-charcoal-900 mb-3">
            Hébergement
          </h2>
          <p className="leading-relaxed">
            La plateforme est hébergée par <strong>Vercel Inc.</strong> (340 Pine Street, Suite 701,
            San Francisco, CA 94104, USA) et utilise les services de base de données de
            <strong> Supabase</strong>.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-charcoal-900 mb-3">
            Propriété intellectuelle
          </h2>
          <p className="leading-relaxed">
            L'ensemble du contenu de ce site (textes, visuels, logo, structure, code) est la propriété
            exclusive de BWT et est protégé par le droit applicable en matière de propriété intellectuelle.
            Toute reproduction, même partielle, est soumise à autorisation préalable écrite de BWT.
          </p>
          <p className="leading-relaxed mt-3">
            Les contenus publiés par les membres (profils, projets) restent la propriété de leur auteure.
            En les publiant sur la plateforme, la membre accorde à BWT une licence non exclusive
            d'affichage dans le cadre des services de la plateforme.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-charcoal-900 mb-3">
            Limitation de responsabilité
          </h2>
          <p className="leading-relaxed">
            BWT met tout en œuvre pour fournir une plateforme fiable et sécurisée. Toutefois,
            BWT ne saurait être tenue responsable des interruptions de service, des pertes de données
            ou des dommages résultant de l'utilisation de la plateforme.
          </p>
          <p className="leading-relaxed mt-3">
            Les liens externes (opportunités, événements) redirigent vers des sites tiers.
            BWT ne contrôle pas ces sites et n'est pas responsable de leur contenu.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-charcoal-900 mb-3">
            Contact
          </h2>
          <p className="leading-relaxed">
            Pour toute question relative aux présentes mentions légales, vous pouvez nous contacter
            via le{" "}
            <a href="/contact" className="text-rose-600 hover:text-rose-700 underline">
              formulaire de contact
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
