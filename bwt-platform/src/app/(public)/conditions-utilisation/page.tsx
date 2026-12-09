import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Conditions d'utilisation",
};

export default function ConditionsUtilisationPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="font-display text-3xl font-bold text-charcoal-900 mb-2">
        Conditions d'utilisation
      </h1>
      <p className="text-sm text-charcoal-400 mb-10">Dernière mise à jour : décembre 2026</p>

      <div className="space-y-8 text-charcoal-700">
        <section>
          <h2 className="font-display text-xl font-bold text-charcoal-900 mb-3">1. Objet</h2>
          <p className="text-sm leading-relaxed">
            Les présentes conditions d'utilisation régissent l'accès et l'utilisation de la plateforme
            Beninese Women In Tech (BWT). En soumettant votre candidature ou en utilisant la plateforme,
            vous acceptez sans réserve les présentes conditions.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-charcoal-900 mb-3">2. Accès à la plateforme</h2>
          <p className="text-sm leading-relaxed mb-3">
            L'espace public est accessible à toutes sans inscription. L'espace membre est réservé aux
            personnes dont la candidature a été validée par l'équipe BWT.
          </p>
          <p className="text-sm leading-relaxed">
            Pour devenir membre, il est nécessaire d'être une femme, d'avoir un lien avec le Bénin
            (nationalité, résidence ou origine) et de s'intéresser au secteur technologique au sens large.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-charcoal-900 mb-3">3. Charte d'utilisation</h2>
          <p className="text-sm leading-relaxed mb-3">En tant que membre, vous vous engagez à :</p>
          <ul className="text-sm space-y-2 ml-4">
            {[
              "Fournir des informations exactes et à jour dans votre profil",
              "Traiter tous les membres avec respect et bienveillance",
              "Ne pas utiliser la plateforme à des fins commerciales non autorisées par BWT",
              "Ne pas publier de contenus illégaux, diffamatoires, discriminatoires ou offensants",
              "Protéger la confidentialité des informations des autres membres",
              "Ne pas tenter d'accéder à des données qui ne vous sont pas destinées",
              "Signaler tout comportement inapproprié à l'équipe BWT",
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-rose-500 mt-0.5 flex-shrink-0" aria-hidden="true">·</span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-charcoal-900 mb-3">4. Contenu publié</h2>
          <p className="text-sm leading-relaxed">
            Vous êtes responsable du contenu que vous publiez sur votre profil (biographie, projets, liens).
            En publiant ce contenu, vous accordez à BWT une licence non exclusive d'affichage
            dans le cadre des services de la plateforme, pour la durée de votre adhésion.
          </p>
          <p className="text-sm leading-relaxed mt-3">
            BWT se réserve le droit de retirer tout contenu qui contreviendrait aux présentes
            conditions ou aux valeurs de la communauté.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-charcoal-900 mb-3">5. Suspension et exclusion</h2>
          <p className="text-sm leading-relaxed">
            BWT se réserve le droit de suspendre ou de désactiver tout compte dont l'utilisation
            contreviendrait aux présentes conditions. En cas d'exclusion, la membre concernée en
            sera informée par email dans la mesure du possible.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-charcoal-900 mb-3">6. Évolution des conditions</h2>
          <p className="text-sm leading-relaxed">
            BWT se réserve le droit de modifier les présentes conditions à tout moment.
            Les membres seront informées des modifications substantielles par email.
            La poursuite de l'utilisation de la plateforme après notification vaut acceptation
            des nouvelles conditions.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-charcoal-900 mb-3">7. Contact</h2>
          <p className="text-sm leading-relaxed">
            Pour toute question relative aux présentes conditions, contactez-nous via le{" "}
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
