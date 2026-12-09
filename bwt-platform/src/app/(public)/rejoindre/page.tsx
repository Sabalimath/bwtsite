import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Rejoindre BWT",
  description:
    "Rejoignez Beninese Women In Tech — la communauté des femmes béninoises dans la tech. Découvrez les critères, les bénéfices et soumettez votre candidature.",
};

const BENEFITS = [
  {
    icon: "◈",
    title: "Un profil professionnel",
    description:
      "Créez et personnalisez votre page publique — partageable comme une carte de visite numérique auprès de recruteurs et partenaires.",
  },
  {
    icon: "⟡",
    title: "Un réseau qualifié",
    description:
      "Accédez à l'annuaire complet des membres. Trouvez des collaboratrices, mentores ou partenaires de projet dans votre domaine.",
  },
  {
    icon: "◎",
    title: "Des opportunités en exclusivité",
    description:
      "Certaines offres (emplois, stages, formations, hackathons) sont réservées aux membres et ne sont visibles nulle part ailleurs.",
  },
  {
    icon: "✦",
    title: "Des événements dédiés",
    description:
      "Participez aux événements BWT — conférences, ateliers, webinaires et rencontres réservés aux membres de la communauté.",
  },
];

const ELIGIBILITY = [
  "Être une femme",
  "Travailler, étudier ou s'intéresser à la tech (au sens large)",
  "Avoir un lien avec le Bénin (nationalité, résidence ou origine)",
  "S'engager à respecter la charte communautaire BWT",
];

const STEPS = [
  {
    number: "01",
    title: "Candidature",
    description: "Remplissez le formulaire de candidature en ligne. Cela prend environ 10 minutes.",
  },
  {
    number: "02",
    title: "Validation",
    description: "L'équipe BWT examine votre candidature dans les meilleurs délais.",
  },
  {
    number: "03",
    title: "Activation",
    description: "Si votre candidature est validée, vous recevez un email pour activer votre compte.",
  },
];

export default function RejoindreePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-charcoal-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-charcoal-900 via-[#2a2920] to-[#1a1912]" aria-hidden="true" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-rose-500/8 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" aria-hidden="true" />

        <div className="relative max-w-[1280px] mx-auto px-6 py-20 lg:py-28">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-rose-400 mb-4">
              Faire partie de BWT
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
              Rejoignez{" "}
              <span className="text-rose-400">BWT</span>
            </h1>
            <p className="text-xl text-white/60 leading-relaxed max-w-lg mb-10">
              Intégrez la communauté des femmes béninoises qui font avancer
              la tech — et donnez à votre parcours la visibilité qu'il mérite.
            </p>
            <Button as="a" href="/rejoindre/candidature" variant="primary" size="xl">
              Soumettre ma candidature
            </Button>
          </div>
        </div>
      </section>

      {/* Critères d'éligibilité */}
      <section aria-labelledby="eligibilite-title" className="py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-rose-500 mb-3">
                Qui peut rejoindre BWT ?
              </p>
              <h2
                id="eligibilite-title"
                className="font-display text-3xl sm:text-4xl font-bold text-charcoal-900 mb-6"
              >
                Critères d'éligibilité
              </h2>
              <p className="text-charcoal-400 leading-relaxed mb-8">
                BWT est ouverte à toutes les femmes qui partagent un lien avec
                le Bénin et un intérêt pour la technologie — quelle que soit leur
                spécialité ou leur niveau d'expérience.
              </p>

              <ul className="space-y-4">
                {ELIGIBILITY.map((criterion, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="mt-0.5 w-6 h-6 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center flex-shrink-0 text-xs font-bold" aria-hidden="true">
                      ✓
                    </span>
                    <span className="text-charcoal-700 leading-relaxed">{criterion}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Charte résumée */}
            <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-8">
              <h3 className="font-display text-lg font-bold text-charcoal-900 mb-4">
                La charte BWT — résumé
              </h3>
              <p className="text-sm text-charcoal-400 leading-relaxed mb-5">
                En rejoignant BWT, chaque membre s'engage à :
              </p>
              <ul className="space-y-3 text-sm text-charcoal-600">
                {[
                  "Traiter les autres membres avec respect et bienveillance",
                  "Ne pas utiliser la plateforme à des fins commerciales non autorisées",
                  "Protéger la vie privée des autres membres",
                  "Contribuer positivement à la communauté",
                  "Signaler tout comportement inapproprié à l'équipe BWT",
                ].map((rule, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="text-rose-500 mt-0.5 flex-shrink-0" aria-hidden="true">·</span>
                    {rule}
                  </li>
                ))}
              </ul>
              <Link
                href="/conditions-utilisation"
                className="mt-5 inline-flex items-center gap-1 text-xs font-medium text-rose-600 hover:text-rose-700 transition-colors"
              >
                Lire les conditions complètes →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Bénéfices */}
      <section aria-labelledby="benefices-title" className="py-20 bg-neutral-50">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-rose-500 mb-3">
              Ce que vous gagnez
            </p>
            <h2
              id="benefices-title"
              className="font-display text-3xl sm:text-4xl font-bold text-charcoal-900"
            >
              Ce que BWT vous apporte
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {BENEFITS.map((benefit) => (
              <div
                key={benefit.title}
                className="bg-white border border-neutral-200 rounded-2xl p-7 hover:border-rose-200 transition-colors"
              >
                <div className="w-11 h-11 bg-rose-100 rounded-xl flex items-center justify-center mb-5">
                  <span className="text-rose-600 text-lg font-bold" aria-hidden="true">
                    {benefit.icon}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-charcoal-900 mb-2">
                  {benefit.title}
                </h3>
                <p className="text-sm text-charcoal-400 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comment ça marche */}
      <section aria-labelledby="process-title" className="py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="text-center max-w-xl mx-auto mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-rose-500 mb-3">
              Le processus
            </p>
            <h2
              id="process-title"
              className="font-display text-3xl sm:text-4xl font-bold text-charcoal-900"
            >
              Comment ça marche ?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Ligne de connexion (desktop) */}
            <div
              className="hidden md:block absolute top-10 left-1/6 right-1/6 h-px bg-neutral-200"
              aria-hidden="true"
            />

            {STEPS.map((step, idx) => (
              <div key={step.number} className="relative text-center">
                {/* Numéro */}
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-rose-500 text-white font-display text-2xl font-extrabold mb-6 relative z-10">
                  {step.number}
                </div>
                <h3 className="font-display text-xl font-bold text-charcoal-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-sm text-charcoal-400 leading-relaxed max-w-xs mx-auto">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="py-20 bg-charcoal-900 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" aria-hidden="true" />

        <div className="relative max-w-[1280px] mx-auto px-6 text-center">
          <p className="font-display text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Prête à rejoindre BWT ?
          </p>
          <p className="text-white/55 text-lg max-w-md mx-auto mb-10">
            La candidature prend environ 10 minutes. L'équipe examine chaque dossier avec soin.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button as="a" href="/rejoindre/candidature" variant="primary" size="xl">
              Soumettre ma candidature
            </Button>
            <Button as="a" href="/contact" variant="ghost" size="xl" className="text-white hover:bg-white/10">
              Des questions ? Contactez-nous
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
