import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
};

export default function PolitiqueConfidentialitePage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="font-display text-3xl font-bold text-charcoal-900 mb-2">
        Politique de confidentialité
      </h1>
      <p className="text-sm text-charcoal-400 mb-10">Dernière mise à jour : décembre 2026</p>

      <div className="space-y-8 text-charcoal-700">
        <section>
          <h2 className="font-display text-xl font-bold text-charcoal-900 mb-3">1. Qui sommes-nous ?</h2>
          <p className="text-sm leading-relaxed">
            Beninese Women In Tech (BWT) est l'organisation responsable du traitement de vos données personnelles
            collectées via la plateforme bwt.com. Nous nous engageons à protéger votre vie privée conformément
            aux bonnes pratiques internationales en matière de protection des données.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-charcoal-900 mb-3">2. Données collectées</h2>
          <p className="text-sm leading-relaxed mb-3">Nous collectons uniquement les données nécessaires au fonctionnement de la plateforme :</p>
          <ul className="text-sm space-y-2 ml-4">
            {[
              "Données d'identité : prénom, nom (collectés lors de la candidature)",
              "Coordonnées : adresse email (jamais rendue publique sans votre consentement)",
              "Données de profil : titre, biographie, compétences, projets, liens professionnels",
              "Données de localisation : pays et ville (si vous choisissez de les partager)",
              "Données de candidature : motivation, niveau d'expérience, parcours (visibles uniquement par l'équipe admin)",
              "Données de connexion : date de dernière connexion, historique de session",
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-rose-500 mt-0.5 flex-shrink-0" aria-hidden="true">·</span>
                {item}
              </li>
            ))}
          </ul>
          <p className="text-sm leading-relaxed mt-3">
            <strong>Nous ne collectons jamais</strong> : numéro de téléphone, données bancaires,
            données sensibles au sens du RGPD (origine ethnique, opinions politiques, religion, etc.).
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-charcoal-900 mb-3">3. Finalités du traitement</h2>
          <div className="text-sm space-y-3">
            {[
              { title: "Gestion de votre candidature", desc: "Examen et traitement de votre demande de rejoindre BWT." },
              { title: "Gestion de votre compte membre", desc: "Création, maintenance et sécurisation de votre espace membre." },
              { title: "Affichage de votre profil", desc: "Publication de votre profil selon vos paramètres de confidentialité." },
              { title: "Communications", desc: "Envoi d'emails relatifs à votre compte, aux opportunités et aux événements (selon vos préférences)." },
              { title: "Sécurité de la plateforme", desc: "Prévention des accès non autorisés et protection des données." },
            ].map((item) => (
              <div key={item.title}>
                <p className="font-medium text-charcoal-800">{item.title}</p>
                <p className="text-charcoal-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-charcoal-900 mb-3">4. Vos droits</h2>
          <p className="text-sm leading-relaxed mb-3">
            Vous disposez des droits suivants sur vos données personnelles :
          </p>
          <ul className="text-sm space-y-2 ml-4">
            {[
              "Droit d'accès : consulter vos données depuis votre espace membre",
              "Droit de rectification : modifier vos informations à tout moment",
              "Droit à l'effacement : demander la suppression de votre compte et de vos données",
              "Droit à la portabilité : télécharger une copie de vos données",
              "Droit d'opposition : désactiver votre profil et vous désabonner des communications",
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-rose-500 mt-0.5 flex-shrink-0" aria-hidden="true">·</span>
                {item}
              </li>
            ))}
          </ul>
          <p className="text-sm leading-relaxed mt-3">
            Pour exercer ces droits, rendez-vous dans vos paramètres ou contactez-nous via le{" "}
            <a href="/contact" className="text-rose-600 hover:text-rose-700 underline">formulaire de contact</a>.
            Les demandes de suppression sont traitées dans un délai maximum de 30 jours.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-charcoal-900 mb-3">5. Durée de conservation</h2>
          <p className="text-sm leading-relaxed">
            Vos données sont conservées aussi longtemps que votre compte est actif.
            En cas de désactivation, vos données sont conservées pendant 12 mois puis supprimées,
            sauf si vous avez fait une demande de suppression anticipée.
            Les candidatures rejetées sont conservées pendant 6 mois.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-charcoal-900 mb-3">6. Sécurité</h2>
          <p className="text-sm leading-relaxed">
            Toutes les communications sont chiffrées (HTTPS). Les mots de passe sont hachés
            et jamais stockés en clair. L'accès aux données est restreint au personnel autorisé de BWT.
            Des sauvegardes régulières sont effectuées.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-charcoal-900 mb-3">7. Cookies</h2>
          <p className="text-sm leading-relaxed">
            La plateforme utilise uniquement des cookies fonctionnels strictement nécessaires
            à votre authentification et à la gestion de votre session. Aucun cookie publicitaire
            ou de traçage tiers n'est utilisé.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-charcoal-900 mb-3">8. Contact</h2>
          <p className="text-sm leading-relaxed">
            Pour toute question concernant cette politique ou vos données personnelles,
            contactez-nous via le{" "}
            <a href="/contact" className="text-rose-600 hover:text-rose-700 underline">formulaire de contact</a>.
          </p>
        </section>
      </div>
    </div>
  );
}
