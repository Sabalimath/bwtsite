"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui";

type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function GlobalError({ error, reset }: ErrorProps) {
  useEffect(() => {
    // Log en production — remplacer par un service de monitoring
    console.error("Global error:", error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-50 px-4">
      <div className="text-center max-w-md">
        <div className="text-5xl mb-6" aria-hidden="true">
          😕
        </div>
        <h1 className="font-display text-2xl font-bold text-charcoal-900 mb-3">
          Une erreur est survenue
        </h1>
        <p className="text-charcoal-400 mb-8 leading-relaxed">
          Quelque chose s'est mal passé. Veuillez réessayer ou revenir à
          l'accueil si le problème persiste.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button onClick={reset} variant="primary" size="md">
            Réessayer
          </Button>
          <Button as="a" href="/" variant="ghost" size="md">
            Retour à l'accueil
          </Button>
        </div>
      </div>
    </div>
  );
}
