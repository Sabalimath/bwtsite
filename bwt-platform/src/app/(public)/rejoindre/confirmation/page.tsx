import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Candidature reçue",
  description: "Votre candidature BWT a bien été reçue. L'équipe la traitera dans les meilleurs délais.",
  robots: { index: false },
};

export default function CandidatureConfirmationPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-20 text-center">
      {/* Icône de succès */}
      <div className="inline-flex items-center justify-center w-20 h-20 bg-success-50 rounded-full mb-8">
        <span className="text-success-600 text-4xl" aria-hidden="true">✓</span>
      </div>

      <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-charcoal-900 mb-4">
        Votre candidature a bien été reçue !
      </h1>

      <p className="text-lg text-charcoal-400 leading-relaxed mb-10 max-w-lg mx-auto">
        Merci de l'intérêt que vous portez à BWT. L'équipe examinera votre dossier
        et vous contactera par email dans les meilleurs délais.
      </p>

      {/* Stepper de suivi */}
      <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-8 mb-10 text-left">
        <p className="font-display text-sm font-bold text-charcoal-900 uppercase tracking-wider mb-6">
          Prochaines étapes
        </p>

        <ol className="space-y-6">
          {[
            {
              step: "01",
              title: "Accusé de réception",
              description: "Vous avez reçu (ou allez recevoir) un email de confirmation de réception.",
              done: true,
            },
            {
              step: "02",
              title: "Examen de votre dossier",
              description: "L'équipe BWT examine votre candidature. Ce processus peut prendre quelques jours.",
              done: false,
            },
            {
              step: "03",
              title: "Réponse de l'équipe",
              description: "Vous recevrez un email de validation ou de refus (respectueux et expliqué).",
              done: false,
            },
            {
              step: "04",
              title: "Activation de votre compte",
              description: "Si votre candidature est acceptée, vous recevrez un lien pour créer votre mot de passe et accéder à la plateforme.",
              done: false,
            },
          ].map((item, idx) => (
            <li key={idx} className="flex items-start gap-4">
              <div className={[
                "w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0",
                item.done
                  ? "bg-success-50 text-success-600"
                  : "bg-neutral-200 text-charcoal-400",
              ].join(" ")} aria-hidden="true">
                {item.done ? "✓" : item.step}
              </div>
              <div>
                <p className={`text-sm font-semibold mb-0.5 ${item.done ? "text-success-700" : "text-charcoal-800"}`}>
                  {item.title}
                  {item.done && (
                    <span className="ml-2 text-xs font-medium text-success-600">Fait</span>
                  )}
                </p>
                <p className="text-xs text-charcoal-400 leading-relaxed">{item.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button as="a" href="/" variant="primary" size="lg">
          Retour à l'accueil
        </Button>
        <Button as="a" href="/opportunites" variant="secondary" size="lg">
          Explorer les opportunités
        </Button>
      </div>

      {/* Note finale */}
      <p className="mt-10 text-xs text-charcoal-200">
        Une question ?{" "}
        <Link href="/contact" className="text-rose-500 hover:text-rose-600 transition-colors">
          Contactez l'équipe BWT
        </Link>
      </p>
    </div>
  );
}
