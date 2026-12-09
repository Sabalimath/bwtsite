import { Button } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-50 px-4">
      <div className="text-center max-w-md">
        <div className="font-display text-8xl font-extrabold text-charcoal-100 mb-4 select-none">
          404
        </div>
        <h1 className="font-display text-2xl font-bold text-charcoal-900 mb-3">
          Page introuvable
        </h1>
        <p className="text-charcoal-400 mb-8 leading-relaxed">
          La page que vous cherchez n'existe pas ou a été déplacée.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button as="a" href="/" variant="primary" size="md">
            Retour à l'accueil
          </Button>
          <Button as="a" href="/membres" variant="secondary" size="md">
            Voir les membres
          </Button>
        </div>
      </div>
    </div>
  );
}
