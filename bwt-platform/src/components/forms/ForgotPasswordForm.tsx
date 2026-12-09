"use client";

import { useActionState } from "react";
import Link from "next/link";
import { requestPasswordReset } from "@/lib/actions/auth";
import type { ActionResult } from "@/lib/actions/auth";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Banner } from "@/components/ui/Banner";

const initialState: ActionResult | null = null;

export function ForgotPasswordForm() {
  const [state, formAction, isPending] = useActionState(
    requestPasswordReset,
    initialState,
  );

  // État succès — afficher uniquement le message de confirmation
  if (state?.success) {
    return (
      <div className="text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-success-50 flex items-center justify-center mx-auto text-2xl">
          ✉️
        </div>
        <div>
          <h2 className="font-display text-lg font-semibold text-charcoal-900 mb-2">
            Email envoyé
          </h2>
          <p className="text-sm text-charcoal-400 leading-relaxed">
            {state.message}
          </p>
        </div>
        <Link
          href="/connexion"
          className="text-sm text-rose-600 font-medium hover:text-rose-700 transition-colors"
        >
          ← Retour à la connexion
        </Link>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-5" noValidate>

      {state && !state.success && (
        <Banner variant="error">{state.error}</Banner>
      )}

      <Input
        type="email"
        name="email"
        label="Adresse email"
        placeholder="votre@email.com"
        autoComplete="email"
        required
        hint="Entrez l'adresse associée à votre compte BWT."
        error={
          state && !state.success
            ? state.fieldErrors?.["email"]?.[0]
            : undefined
        }
      />

      <Button
        type="submit"
        variant="primary"
        size="lg"
        fullWidth
        isLoading={isPending}
      >
        {isPending ? "Envoi en cours…" : "Recevoir le lien de réinitialisation"}
      </Button>

      <p className="text-center text-sm">
        <Link
          href="/connexion"
          className="text-charcoal-400 hover:text-charcoal-800 transition-colors"
        >
          ← Retour à la connexion
        </Link>
      </p>
    </form>
  );
}
