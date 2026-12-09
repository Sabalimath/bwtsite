"use client";

import { useActionState, useState } from "react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Banner } from "@/components/ui/Banner";
import { updateEmail, updatePassword } from "@/lib/actions/settings";
import type { ActionResult } from "@/lib/actions/auth";

export function AccountSettingsForm({ currentEmail }: { currentEmail: string }) {
  const [emailState, emailAction, emailPending] = useActionState<ActionResult | null, FormData>(
    updateEmail, null,
  );
  const [pwState, pwAction, pwPending] = useActionState<ActionResult | null, FormData>(
    updatePassword, null,
  );

  const [showPw, setShowPw] = useState({ current: false, new: false, confirm: false });

  const emailErrors  = emailState && !emailState.success ? emailState.fieldErrors : undefined;
  const pwErrors     = pwState && !pwState.success ? pwState.fieldErrors : undefined;

  return (
    <div className="space-y-10 max-w-xl">
      {/* Modifier l'email */}
      <section>
        <h2 className="font-display text-lg font-bold text-charcoal-900 mb-1">
          Adresse email
        </h2>
        <p className="text-sm text-charcoal-400 mb-5">
          Email actuel : <span className="font-medium text-charcoal-700">{currentEmail}</span>
        </p>

        <form action={emailAction} className="space-y-4">
          {emailState?.success && <Banner variant="success">{emailState.message}</Banner>}
          {emailState && !emailState.success && <Banner variant="error">{emailState.error}</Banner>}

          <Input
            label="Nouvel email"
            name="email"
            type="email"
            required
            placeholder="nouveau@email.com"
            error={emailErrors?.["email"]?.[0]}
          />

          <Button type="submit" variant="primary" size="md" isLoading={emailPending}>
            {emailPending ? "Mise à jour…" : "Mettre à jour l'email"}
          </Button>
        </form>
      </section>

      <div className="border-t border-neutral-200" />

      {/* Modifier le mot de passe */}
      <section>
        <h2 className="font-display text-lg font-bold text-charcoal-900 mb-1">
          Mot de passe
        </h2>
        <p className="text-sm text-charcoal-400 mb-5">
          Minimum 8 caractères, avec une majuscule, une minuscule et un chiffre.
        </p>

        <form action={pwAction} className="space-y-4">
          {pwState?.success && <Banner variant="success">{pwState.message}</Banner>}
          {pwState && !pwState.success && <Banner variant="error">{pwState.error}</Banner>}

          {[
            { name: "currentPassword", label: "Mot de passe actuel",   key: "current" as const },
            { name: "newPassword",     label: "Nouveau mot de passe",  key: "new" as const },
            { name: "confirmPassword", label: "Confirmer le nouveau",  key: "confirm" as const },
          ].map((field) => (
            <div key={field.name}>
              <label htmlFor={field.name} className="block text-sm font-medium text-charcoal-800 mb-1.5">
                {field.label} <span className="text-rose-500" aria-hidden="true">*</span>
              </label>
              <div className="relative">
                <input
                  id={field.name}
                  name={field.name}
                  type={showPw[field.key] ? "text" : "password"}
                  required
                  autoComplete={field.key === "current" ? "current-password" : "new-password"}
                  className={[
                    "h-11 w-full px-3.5 pr-11 rounded-md border bg-white text-sm text-charcoal-800",
                    "focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500 transition-colors",
                    pwErrors?.[field.name]?.[0] ? "border-error-500 bg-error-50" : "border-neutral-300",
                  ].join(" ")}
                  aria-invalid={pwErrors?.[field.name]?.[0] ? "true" : undefined}
                />
                <button
                  type="button"
                  onClick={() => setShowPw((p) => ({ ...p, [field.key]: !p[field.key] }))}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal-400 hover:text-charcoal-800 transition-colors"
                  aria-label={showPw[field.key] ? "Masquer" : "Afficher"}
                >
                  {showPw[field.key] ? "🙈" : "👁️"}
                </button>
              </div>
              {pwErrors?.[field.name]?.[0] && (
                <p className="text-xs text-error-700 mt-1" role="alert">
                  {pwErrors[field.name]![0]}
                </p>
              )}
            </div>
          ))}

          <Button type="submit" variant="primary" size="md" isLoading={pwPending}>
            {pwPending ? "Mise à jour…" : "Modifier le mot de passe"}
          </Button>
        </form>
      </section>
    </div>
  );
}
