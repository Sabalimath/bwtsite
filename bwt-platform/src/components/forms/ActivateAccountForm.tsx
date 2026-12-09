"use client";

import { useActionState, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { activateAccount } from "@/lib/actions/auth";
import type { ActionResult } from "@/lib/actions/auth";
import { Button } from "@/components/ui/Button";
import { Banner } from "@/components/ui/Banner";
import { PasswordStrength } from "@/components/ui/PasswordStrength";

const initialState: ActionResult | null = null;

type ActivateAccountFormProps = {
  firstName: string;
};

export function ActivateAccountForm({ firstName }: ActivateAccountFormProps) {
  const [state, formAction, isPending] = useActionState(activateAccount, initialState);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  // Redirection vers le tableau de bord après activation réussie
  useEffect(() => {
    if (state?.success) {
      const timer = setTimeout(() => {
        router.push("/espace-membre/tableau-de-bord");
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [state, router]);

  const fieldErrors = state && !state.success ? state.fieldErrors : undefined;

  if (state?.success) {
    return (
      <div className="text-center space-y-6 py-4">
        {/* Icône succès */}
        <div className="w-20 h-20 rounded-full bg-success-50 border-2 border-success-500 flex items-center justify-center mx-auto text-3xl animate-fade-in">
          🎉
        </div>

        <div>
          <h2 className="font-display text-xl font-bold text-charcoal-900 mb-2">
            Bienvenue dans la communauté BWT !
          </h2>
          <p className="text-sm text-charcoal-400 leading-relaxed">
            {state.message}
          </p>
          <p className="text-xs text-charcoal-200 mt-3">
            Redirection vers votre tableau de bord…
          </p>
        </div>

        {/* Barre de progression */}
        <div className="w-full h-1 bg-neutral-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-rose-500 rounded-full"
            style={{
              animation: "progress-bar 3s linear forwards",
              width: "0%",
            }}
          />
        </div>

        <style>{`
          @keyframes progress-bar {
            from { width: 0%; }
            to   { width: 100%; }
          }
        `}</style>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-5" noValidate>

      {/* Message de bienvenue personnalisé */}
      <Banner variant="success">
        Bonjour <strong>{firstName}</strong> ! Votre candidature a été validée.
        Choisissez un mot de passe pour accéder à votre espace membre.
      </Banner>

      {/* Erreur globale */}
      {state && !state.success && (
        <Banner variant="error">{state.error}</Banner>
      )}

      {/* Nouveau mot de passe */}
      <div className="space-y-1.5">
        <label
          htmlFor="password"
          className="text-sm font-medium text-charcoal-800"
        >
          Choisissez un mot de passe
          <span className="text-rose-500 ml-1" aria-hidden="true">*</span>
        </label>
        <div className="relative">
          <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-invalid={fieldErrors?.["password"] ? "true" : undefined}
            aria-describedby="password-strength"
            className={[
              "h-11 w-full px-3.5 pr-11",
              "rounded-md border bg-white",
              "text-sm text-charcoal-800",
              "transition-colors duration-150",
              "focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500",
              fieldErrors?.["password"]
                ? "border-error-500 bg-error-50"
                : "border-neutral-300",
            ].join(" ")}
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal-400 hover:text-charcoal-800 transition-colors"
            aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
          >
            {showPassword ? "🙈" : "👁️"}
          </button>
        </div>
        {fieldErrors?.["password"] && (
          <p className="text-xs text-error-700 flex items-center gap-1" role="alert">
            <span aria-hidden="true">✗</span>
            {fieldErrors["password"][0]}
          </p>
        )}
        <div id="password-strength">
          <PasswordStrength password={password} />
        </div>
      </div>

      {/* Confirmation */}
      <div className="space-y-1.5">
        <label
          htmlFor="confirmPassword"
          className="text-sm font-medium text-charcoal-800"
        >
          Confirmer le mot de passe
          <span className="text-rose-500 ml-1" aria-hidden="true">*</span>
        </label>
        <input
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          autoComplete="new-password"
          required
          aria-invalid={fieldErrors?.["confirmPassword"] ? "true" : undefined}
          className={[
            "h-11 w-full px-3.5",
            "rounded-md border bg-white",
            "text-sm text-charcoal-800",
            "transition-colors duration-150",
            "focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500",
            fieldErrors?.["confirmPassword"]
              ? "border-error-500 bg-error-50"
              : "border-neutral-300",
          ].join(" ")}
        />
        {fieldErrors?.["confirmPassword"] && (
          <p className="text-xs text-error-700 flex items-center gap-1" role="alert">
            <span aria-hidden="true">✗</span>
            {fieldErrors["confirmPassword"][0]}
          </p>
        )}
      </div>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        fullWidth
        isLoading={isPending}
      >
        {isPending ? "Activation en cours…" : "Activer mon compte"}
      </Button>
    </form>
  );
}
