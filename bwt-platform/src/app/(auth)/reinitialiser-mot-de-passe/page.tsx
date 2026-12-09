import type { Metadata } from "next";
import { ResetPasswordForm } from "@/components/forms/ResetPasswordForm";

export const metadata: Metadata = {
  title: "Réinitialiser le mot de passe",
  robots: { index: false },
};

/**
 * Page de réinitialisation du mot de passe.
 * Supabase redirige ici après le clic sur le lien email.
 * Le token est géré automatiquement par @supabase/ssr via les cookies.
 */
export default function ReinitialisationPage() {
  return (
    <>
      <div className="mb-6 text-center">
        <h1 className="font-display text-2xl font-bold text-charcoal-900 mb-1">
          Nouveau mot de passe
        </h1>
        <p className="text-sm text-charcoal-400">
          Choisissez un mot de passe sécurisé pour votre compte BWT.
        </p>
      </div>

      <ResetPasswordForm />
    </>
  );
}
