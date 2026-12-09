import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Paramètres système — Admin",
  robots: { index: false },
};

export default function AdminParametresPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-charcoal-900">
          Paramètres système
        </h1>
        <p className="text-sm text-charcoal-400 mt-1">
          Configuration globale de la plateforme BWT. Cette section sera développée en V2.
        </p>
      </div>

      <div className="bg-white border border-neutral-200 rounded-2xl p-10 text-center">
        <div className="w-16 h-16 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl" aria-hidden="true">⚙</span>
        </div>
        <p className="font-display text-lg font-semibold text-charcoal-900 mb-2">
          Paramètres en cours de développement
        </p>
        <p className="text-sm text-charcoal-400 max-w-sm mx-auto">
          Cette section inclura la configuration des emails transactionnels,
          des délais, et d'autres paramètres système — disponible en V2.
        </p>
      </div>
    </div>
  );
}
