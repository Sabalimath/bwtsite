import type { Metadata } from "next";
import { ForgotPasswordForm } from "@/components/forms/ForgotPasswordForm";

export const metadata: Metadata = {
  title: "Mot de passe oublié",
  robots: { index: false },
};

export default function MotDePasseOubliePage() {
  return (
    <>
      <div className="mb-6 text-center">
        <h1 className="font-display text-2xl font-bold text-charcoal-900 mb-1">
          Mot de passe oublié ?
        </h1>
        <p className="text-sm text-charcoal-400 leading-relaxed">
          Pas de panique. Renseignez votre email et nous vous enverrons
          un lien pour réinitialiser votre mot de passe.
        </p>
      </div>

      <ForgotPasswordForm />
    </>
  );
}
