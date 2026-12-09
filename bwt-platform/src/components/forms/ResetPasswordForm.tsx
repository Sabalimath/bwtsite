"use client";

import { useActionState, useState } from "react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { resetPassword } from "@/lib/actions/auth";
import type { ActionResult } from "@/lib/actions/auth";
import { Button } from "@/components/ui/Button";
import { Banner } from "@/components/ui/Banner";
import { PasswordStrength } from "@/components/ui/PasswordStrength";

const initialState: ActionResult | null = null;

export function ResetPasswordForm() {
  const [state, formAction, isPending] = useActionState(resetPassword, initialState);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  // Redirection automatique après succès
  useEffect(() => {
    if (state?.success) {
      const timer = setTimeout(() => {
        router.push("/connexion");
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [state, router]);

  const fieldErrors = state && !state.success ? state.fieldErrors : undefined;

  if (state?.success) {
    return (
      <div className="text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-success-50 flex items-center justify-center mx-auto text-2xl">
          ✓
        </div>
        <div>
          <h2 className="font-display text-lg font-semibold text-charcoal-900 mb-2">
            Mot de passe mis à jour
          </h2>
          <p className="text-sm text-charcoal-400">
            {state.message} Redirection vers la connexion…
          </p>
        </div>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-5" noValidate>

      {state && !state.success && (
        <Banner variant="error">{state.error}</Banner>
      )}

      {/* Nouveau mot de passe */}
      <div className="space-y-1.5">
        <label
          htmlFor="password"
          className="text-sm font-medium text-charcoal-800"
        >
          Nouveau mot de passe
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
            aria-label={showPassword ? "Masquer" : "Afficher"}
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
        <PasswordStrength password={password} />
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
        {isPending ? "Mise à jour…" : "Enregistrer le nouveau mot de passe"}
      </Button>
    </form>
  );
}
