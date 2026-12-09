import type { Metadata } from "next";
import { ContactPageForm } from "@/components/forms/ContactPageForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contactez l'équipe Beninese Women In Tech — partenariats, questions, opportunités à soumettre.",
};

export default function ContactPage() {
  return (
    <>
      {/* En-tête */}
      <section className="bg-white border-b border-neutral-200 pt-10 pb-8">
        <div className="max-w-[1280px] mx-auto px-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-rose-500 mb-2">
            Parlons-nous
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-charcoal-900">
            Contactez-nous
          </h1>
          <p className="text-charcoal-400 mt-2 max-w-xl">
            Une question, une proposition de partenariat, une opportunité à soumettre ?
            L'équipe BWT vous répondra dans les meilleurs délais.
          </p>
        </div>
      </section>

      <div className="max-w-[1280px] mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Formulaire */}
          <div>
            <ContactPageForm />
          </div>

          {/* Infos de contact */}
          <div className="space-y-8">
            <div>
              <h2 className="font-display text-xl font-bold text-charcoal-900 mb-6">
                Pourquoi nous contacter ?
              </h2>

              <div className="space-y-5">
                {[
                  {
                    icon: "🤝",
                    title: "Partenariat",
                    description:
                      "Vous souhaitez soutenir BWT, co-organiser un événement ou proposer un programme pour nos membres.",
                  },
                  {
                    icon: "💼",
                    title: "Opportunité à soumettre",
                    description:
                      "Vous avez un emploi, une formation ou une bourse à partager avec la communauté BWT.",
                  },
                  {
                    icon: "❓",
                    title: "Question générale",
                    description:
                      "Toute autre question sur BWT, la plateforme ou la communauté.",
                  },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-4">
                    <span className="w-10 h-10 bg-rose-50 rounded-xl flex items-center justify-center text-lg flex-shrink-0" aria-hidden="true">
                      {item.icon}
                    </span>
                    <div>
                      <p className="font-medium text-charcoal-900 mb-1">{item.title}</p>
                      <p className="text-sm text-charcoal-400 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Note sécurité */}
            <div className="bg-neutral-50 border border-neutral-200 rounded-xl p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-400 mb-2">
                Protection de la vie privée
              </p>
              <p className="text-sm text-charcoal-600 leading-relaxed">
                Votre adresse email n'est jamais affichée publiquement. Les messages
                soumis via ce formulaire sont uniquement visibles par l'équipe BWT.
              </p>
            </div>

            {/* Lien candidature */}
            <div className="bg-charcoal-900 rounded-xl p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-rose-500/15 rounded-full blur-xl -translate-y-1/2 translate-x-1/2" aria-hidden="true" />
              <div className="relative">
                <p className="font-display text-sm font-bold text-white mb-2">
                  Vous souhaitez rejoindre BWT ?
                </p>
                <p className="text-xs text-white/50 leading-relaxed mb-4">
                  Le formulaire de contact n'est pas la voie pour rejoindre la communauté.
                  Utilisez plutôt le formulaire de candidature.
                </p>
                <a
                  href="/rejoindre/candidature"
                  className="inline-flex items-center h-9 px-4 rounded-md bg-rose-500 text-white text-xs font-medium hover:bg-rose-600 transition-colors"
                >
                  Soumettre ma candidature →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
