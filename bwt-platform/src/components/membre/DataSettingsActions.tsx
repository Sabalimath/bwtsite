"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Banner } from "@/components/ui/Banner";
import { deactivateAccount } from "@/lib/actions/settings";

export function DataSettingsActions() {
  const [showDeactivateConfirm, setShowDeactivateConfirm] = useState(false);
  const [isDeactivating, setIsDeactivating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDeactivate = async () => {
    setIsDeactivating(true);
    setError(null);
    const result = await deactivateAccount();
    if (!result.success) {
      setError(result.error);
      setIsDeactivating(false);
      setShowDeactivateConfirm(false);
    }
  };

  return (
    <div className="space-y-10 max-w-xl">
      {error && <Banner variant="error">{error}</Banner>}

      {/* Télécharger mes données */}
      <section>
        <h2 className="font-display text-lg font-bold text-charcoal-900 mb-1">
          Télécharger mes données
        </h2>
        <p className="text-sm text-charcoal-400 leading-relaxed mb-5">
          Téléchargez une copie de toutes les données personnelles associées à votre compte BWT.
          Cette fonctionnalité sera disponible prochainement.
        </p>
        <Button variant="secondary" size="md" disabled>
          Télécharger mes données (bientôt disponible)
        </Button>
      </section>

      <div className="border-t border-neutral-200" />

      {/* Demander la suppression */}
      <section>
        <h2 className="font-display text-lg font-bold text-charcoal-900 mb-1">
          Demander la suppression de mes données
        </h2>
        <p className="text-sm text-charcoal-400 leading-relaxed mb-5">
          Vous pouvez demander la suppression de l'ensemble de vos données personnelles.
          Cette demande sera traitée manuellement par l'équipe BWT dans un délai de 30 jours.
          Votre compte sera définitivement supprimé après traitement.
        </p>
        <a
          href="/contact"
          className="inline-flex items-center h-10 px-4 rounded-md border border-neutral-200 bg-white text-sm font-medium text-charcoal-700 hover:border-neutral-300 transition-colors"
        >
          Contacter l'équipe BWT →
        </a>
      </section>

      <div className="border-t border-neutral-200" />

      {/* Désactiver le compte */}
      <section>
        <h2 className="font-display text-lg font-bold text-charcoal-900 mb-1">
          Désactiver mon compte
        </h2>
        <p className="text-sm text-charcoal-400 leading-relaxed mb-5">
          Désactivez temporairement votre compte. Votre profil disparaîtra de tous les annuaires,
          mais vos données seront conservées. Vous pourrez réactiver votre compte en contactant l'équipe BWT.
        </p>

        {!showDeactivateConfirm ? (
          <Button
            variant="destructive"
            size="md"
            onClick={() => setShowDeactivateConfirm(true)}
          >
            Désactiver mon compte
          </Button>
        ) : (
          <div className="bg-error-50 border border-error-500/30 rounded-xl p-5 space-y-4">
            <p className="text-sm font-semibold text-error-700">
              Êtes-vous sûre de vouloir désactiver votre compte ?
            </p>
            <p className="text-xs text-error-700/80 leading-relaxed">
              Votre profil sera masqué immédiatement et vous serez déconnectée. Cette action
              est réversible en contactant l'équipe BWT.
            </p>
            <div className="flex gap-3">
              <Button
                variant="destructive"
                size="sm"
                isLoading={isDeactivating}
                onClick={handleDeactivate}
              >
                {isDeactivating ? "Désactivation…" : "Confirmer la désactivation"}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowDeactivateConfirm(false)}
              >
                Annuler
              </Button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
