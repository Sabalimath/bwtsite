import type { Metadata } from "next";
import { CandidatureForm } from "@/components/forms/CandidatureForm";

export const metadata: Metadata = {
  title: "Formulaire de candidature",
  description: "Soumettez votre candidature pour rejoindre Beninese Women In Tech.",
  robots: { index: false },
};

export default function CandidaturePage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      {/* En-tête */}
      <div className="mb-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-rose-500 mb-3">
          Étape 1 sur 2
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-charcoal-900 mb-3">
          Votre candidature BWT
        </h1>
        <p className="text-charcoal-400 leading-relaxed">
          Remplissez ce formulaire pour soumettre votre candidature. L'équipe BWT
          examinera votre dossier et vous répondra dans les meilleurs délais.
        </p>
      </div>

      {/* Indicateur de progression */}
      <div className="flex gap-2 mb-10" aria-label="Étapes du formulaire">
        <div className="flex-1 h-1 bg-rose-500 rounded-full" />
        <div className="flex-1 h-1 bg-neutral-200 rounded-full" />
      </div>

      <CandidatureForm />
    </div>
  );
}
