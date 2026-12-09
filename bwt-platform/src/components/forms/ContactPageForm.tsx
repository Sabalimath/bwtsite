"use client";

import { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { Banner } from "@/components/ui/Banner";

type FormData = {
  full_name: string;
  email: string;
  subject: string;
  message: string;
  consent_data: boolean;
};

type FieldErrors = Partial<Record<keyof FormData, string>>;

const SUBJECTS = [
  { value: "partenariat",  label: "Partenariat" },
  { value: "opportunite",  label: "Opportunité à soumettre" },
  { value: "question",     label: "Question générale" },
  { value: "autre",        label: "Autre" },
];

const INITIAL: FormData = {
  full_name: "",
  email: "",
  subject: "",
  message: "",
  consent_data: false,
};

function validate(data: FormData): FieldErrors {
  const errors: FieldErrors = {};
  if (!data.full_name.trim() || data.full_name.trim().length < 2)
    errors.full_name = "Veuillez indiquer votre prénom et nom.";
  if (!data.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    errors.email = "Adresse email invalide.";
  if (!data.subject)
    errors.subject = "Veuillez sélectionner un objet.";
  if (!data.message.trim() || data.message.trim().length < 20)
    errors.message = "Le message doit contenir au moins 20 caractères.";
  if (!data.consent_data)
    errors.consent_data = "Le consentement au traitement des données est requis.";
  return errors;
}

export function ContactPageForm() {
  const [form, setForm] = useState<FormData>(INITIAL);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "pending" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const update = (field: keyof FormData, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => { const e = { ...prev }; delete e[field]; return e; });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});
    setStatus("pending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name:    form.full_name.trim(),
          email:        form.email.trim().toLowerCase(),
          subject:      form.subject,
          message:      form.message.trim(),
          consent_data: true,
        }),
      });

      if (res.ok) {
        setStatus("success");
        setForm(INITIAL);
      } else {
        const body = await res.json().catch(() => ({}));
        setErrorMsg(body?.error ?? "Une erreur est survenue. Veuillez réessayer.");
        setStatus("error");
      }
    } catch {
      setErrorMsg("Erreur réseau. Vérifiez votre connexion et réessayez.");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="bg-success-50 border border-success-500/30 rounded-2xl p-10 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-success-50 rounded-full mb-4 border border-success-500/30">
          <span className="text-success-600 text-2xl" aria-hidden="true">✓</span>
        </div>
        <p className="font-display text-xl font-bold text-charcoal-900 mb-2">
          Message envoyé !
        </p>
        <p className="text-sm text-charcoal-400 leading-relaxed">
          Merci de nous avoir contactées. Vous recevrez un accusé de réception
          par email et l'équipe vous répondra dans les meilleurs délais.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {status === "error" && errorMsg && (
        <Banner variant="error">{errorMsg}</Banner>
      )}

      <Input
        label="Prénom et nom"
        name="full_name"
        type="text"
        required
        autoComplete="name"
        value={form.full_name}
        onChange={(e) => update("full_name", e.target.value)}
        error={errors.full_name}
        placeholder="Votre prénom et nom"
      />

      <Input
        label="Adresse email"
        name="email"
        type="email"
        required
        autoComplete="email"
        value={form.email}
        onChange={(e) => update("email", e.target.value)}
        error={errors.email}
        placeholder="votre@email.com"
      />

      {/* Objet */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="subject" className="text-sm font-medium text-charcoal-800">
          Objet <span className="text-rose-500" aria-hidden="true">*</span>
        </label>
        <select
          id="subject"
          name="subject"
          value={form.subject}
          onChange={(e) => update("subject", e.target.value)}
          required
          className={[
            "h-11 w-full px-3.5 rounded-md border bg-white text-sm text-charcoal-800 appearance-none",
            "focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500 transition-colors",
            errors.subject ? "border-error-500 bg-error-50" : "border-neutral-300",
          ].join(" ")}
          aria-invalid={errors.subject ? "true" : undefined}
        >
          <option value="">Sélectionner un objet</option>
          {SUBJECTS.map((s) => (
            <option key={s.value} value={s.value}>{s.label}</option>
          ))}
        </select>
        {errors.subject && (
          <p className="text-xs text-error-700 flex items-center gap-1" role="alert">
            <span aria-hidden="true">✗</span> {errors.subject}
          </p>
        )}
      </div>

      <Textarea
        label="Message"
        id="message"
        name="message"
        required
        rows={6}
        maxLength={2000}
        currentLength={form.message.length}
        value={form.message}
        onChange={(e) => update("message", e.target.value)}
        error={errors.message}
        placeholder="Votre message…"
      />

      {/* Consentement */}
      <div>
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={form.consent_data}
            onChange={(e) => update("consent_data", e.target.checked)}
            className="mt-0.5 w-4 h-4 rounded border-neutral-300 accent-rose-500 cursor-pointer flex-shrink-0"
            aria-required="true"
            aria-invalid={errors.consent_data ? "true" : undefined}
          />
          <span className="text-sm text-charcoal-700">
            Je consens au traitement de mes données personnelles par l'équipe BWT
            pour le traitement de ma demande.{" "}
            <span className="text-rose-500" aria-hidden="true">*</span>
          </span>
        </label>
        {errors.consent_data && (
          <p className="mt-1.5 ml-7 text-xs text-error-700" role="alert">
            {errors.consent_data}
          </p>
        )}
      </div>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        fullWidth
        isLoading={status === "pending"}
      >
        {status === "pending" ? "Envoi en cours…" : "Envoyer le message"}
      </Button>
    </form>
  );
}
