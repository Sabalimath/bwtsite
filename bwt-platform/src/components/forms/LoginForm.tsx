"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { login } from "@/lib/actions/auth";
import type { ActionResult } from "@/lib/actions/auth";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Banner } from "@/components/ui/Banner";

const initialState: ActionResult | null = null;

export function LoginForm() {
  const [state, formAction, isPending] = useActionState(login, initialState);
  const [showPassword, setShowPassword] = useState(false);

  const fieldErrors = state && !state.success ? state.fieldErrors : undefined;

  return (
    <form action={formAction} className="space-y-5" noValidate>

      {/* Erreur globale */}
      {state && !state.success && (
        <Banner variant="error">
          {state.error}
        </Banner>
      )}

      {/* Email */}
      <Input
        type="email"
        name="email"
        label="Adresse email"
        placeholder="votre@email.com"
        autoComplete="email"
        required
        error={fieldErrors?.["email"]?.[0]}
      />

      {/* Mot de passe */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label
            htmlFor="password"
            className="text-sm font-medium text-charcoal-800"
          >
            Mot de passe
            <span className="text-rose-500 ml-1" aria-hidden="true">*</span>
          </label>
          <Link
            href="/mot-de-passe-oublie"
            className="text-xs text-rose-600 hover:text-rose-700 font-medium transition-colors"
          >
            Mot de passe oublié ?
          </Link>
        </div>
        <div className="relative">
          <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            required
            aria-invalid={fieldErrors?.["password"] ? "true" : undefined}
            className={[
              "h-11 w-full px-3.5 pr-11",
              "rounded-md border bg-white",
              "text-sm text-charcoal-800 placeholder:text-charcoal-200",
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
      </div>

      {/* Rester connectée */}
      <label className="flex items-center gap-3 cursor-pointer">
        <input
          type="checkbox"
          name="rememberMe"
          className="w-4 h-4 rounded border-neutral-300 text-rose-500 accent-rose-500 cursor-pointer"
        />
        <span className="text-sm text-charcoal-600">Rester connectée</span>
      </label>

      {/* Submit */}
      <Button
        type="submit"
        variant="primary"
        size="lg"
        fullWidth
        isLoading={isPending}
      >
        {isPending ? "Connexion en cours…" : "Se connecter"}
      </Button>

      {/* Lien candidature */}
      <p className="text-center text-sm text-charcoal-400">
        Pas encore membre ?{" "}
        <Link
          href="/rejoindre"
          className="text-rose-600 font-medium hover:text-rose-700 transition-colors"
        >
          Rejoindre BWT
        </Link>
      </p>
    </form>
  );
}
