import type { Metadata } from "next";
import { LoginForm } from "@/components/forms/LoginForm";

export const metadata: Metadata = {
  title: "Connexion",
  robots: { index: false },
};

export default function ConnexionPage() {
  return (
    <>
      <div className="mb-6 text-center">
        <h1 className="font-display text-2xl font-bold text-charcoal-900 mb-1">
          Bon retour !
        </h1>
        <p className="text-sm text-charcoal-400">
          Connectez-vous à votre espace BWT
        </p>
      </div>

      <LoginForm />
    </>
  );
}
